export const mergeVisibleOrder = (allIds, visibleIds) => {
  const visible = new Set(visibleIds)
  const reordered = [...visibleIds]

  return allIds.map((id) => (visible.has(id) ? reordered.shift() : id))
}
