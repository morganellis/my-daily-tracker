import * as SQLite from "expo-sqlite"
import { addDays } from "./utils/dates"

const db = SQLite.openDatabaseSync("tracker.db")

// Schedules use [effective_from, effective_to): inclusive start, exclusive end, NULL end = ongoing.
const OVERLAP = `EXISTS (
  SELECT 1 FROM item_schedules s
  WHERE s.item_id = NEW.item_id AND s.id IS NOT NEW.id
    AND s.effective_from < COALESCE(NEW.effective_to, '9999-12-31')
    AND NEW.effective_from < COALESCE(s.effective_to, '9999-12-31')
)`

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS item_schedules (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES items(id),
  minimum_count INTEGER NOT NULL CHECK (minimum_count >= 1),
  goal_count INTEGER NOT NULL CHECK (goal_count >= minimum_count),
  effective_from TEXT NOT NULL,
  effective_to TEXT
);

CREATE INDEX IF NOT EXISTS idx_schedules_item_dates
  ON item_schedules (item_id, effective_from, effective_to);

CREATE TABLE IF NOT EXISTS completions (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES items(id),
  date TEXT NOT NULL,
  slot_index INTEGER NOT NULL,
  completed_at TEXT NOT NULL,
  UNIQUE (item_id, date, slot_index)
);

CREATE INDEX IF NOT EXISTS idx_completions_date ON completions (date);

CREATE TRIGGER IF NOT EXISTS schedules_no_overlap_insert BEFORE INSERT ON item_schedules
WHEN ${OVERLAP} BEGIN SELECT RAISE(ABORT, 'overlapping schedule'); END;

CREATE TRIGGER IF NOT EXISTS schedules_no_overlap_update BEFORE UPDATE ON item_schedules
WHEN ${OVERLAP} BEGIN SELECT RAISE(ABORT, 'overlapping schedule'); END;
`

export const initDb = () => db.execAsync(SCHEMA)

export const loadAll = async () => {
  const [items, schedules, completions] = await Promise.all([
    db.getAllAsync("SELECT id, title, sort_order AS sortOrder FROM items ORDER BY sort_order"),
    db.getAllAsync(`
      SELECT id, item_id AS itemId, minimum_count AS minimum, goal_count AS goal,
        effective_from AS effectiveFrom, effective_to AS effectiveTo
      FROM item_schedules
    `),
    db.getAllAsync("SELECT item_id AS itemId, date, slot_index AS slot FROM completions"),
  ])

  return { items, schedules, completions }
}

const scheduleOn = (itemId, date) => {
  const sql = `
    SELECT * FROM item_schedules
    WHERE item_id = ? AND effective_from <= ? AND (effective_to IS NULL OR effective_to > ?)
  `
  return db.getFirstAsync(sql, [itemId, date, date])
}

const insertSchedule = (itemId, minimum, goal, from, to) => {
  const sql = `
    INSERT INTO item_schedules (item_id, minimum_count, goal_count, effective_from, effective_to)
    VALUES (?, ?, ?, ?, ?)
  `
  return db.runAsync(sql, [itemId, minimum, goal, from, to])
}

export const createItem = ({ title, minimum, goal, recurring, dates }) => {
  const nextSortOrder = "SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM items"
  const insertItem = "INSERT INTO items (title, sort_order, created_at) VALUES (?, ?, ?)"

  return db.withTransactionAsync(async () => {
    const { next } = await db.getFirstAsync(nextSortOrder)
    const createdAt = new Date().toISOString()
    const { lastInsertRowId: id } = await db.runAsync(insertItem, [title, next, createdAt])

    for (const date of dates) {
      await insertSchedule(id, minimum, goal, date, recurring ? null : addDays(date, 1))
    }
  })
}

export const updateItem = (id, { title, minimum, goal }, date) => {
  return db.withTransactionAsync(async () => {
    await db.runAsync("UPDATE items SET title = ? WHERE id = ?", [title, id])
    const s = await scheduleOn(id, date)

    if (s.minimum_count === minimum && s.goal_count === goal) return

    if (s.effective_from === date) {
      const sql = "UPDATE item_schedules SET minimum_count = ?, goal_count = ? WHERE id = ?"
      return db.runAsync(sql, [minimum, goal, s.id])
    }

    await db.runAsync("UPDATE item_schedules SET effective_to = ? WHERE id = ?", [date, s.id])
    await insertSchedule(id, minimum, goal, date, s.effective_to)
  })
}

export const discontinueItem = (id, date) => {
  const deleteLater = "DELETE FROM item_schedules WHERE item_id = ? AND effective_from >= ?"

  const endCurrent = `
    UPDATE item_schedules SET effective_to = ?
    WHERE item_id = ? AND (effective_to IS NULL OR effective_to > ?)
  `

  return db.withTransactionAsync(async () => {
    await db.runAsync(deleteLater, [id, date])
    await db.runAsync(endCurrent, [date, id, date])
  })
}

export const reorderItems = (ids) => {
  return db.withTransactionAsync(async () => {
    for (const [i, id] of ids.entries()) {
      await db.runAsync("UPDATE items SET sort_order = ? WHERE id = ?", [i, id])
    }
  })
}

export const addCompletion = (itemId, date, slot) => {
  const sql = `
    INSERT OR IGNORE INTO completions (item_id, date, slot_index, completed_at)
    VALUES (?, ?, ?, ?)
  `
  return db.runAsync(sql, [itemId, date, slot, new Date().toISOString()])
}

export const removeCompletion = (itemId, date, slot) => {
  const sql = "DELETE FROM completions WHERE item_id = ? AND date = ? AND slot_index = ?"
  return db.runAsync(sql, [itemId, date, slot])
}
