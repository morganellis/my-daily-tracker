import { useState } from "react"
import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import PageHeader from "../../components/PageHeader"
import { formatDayLabel } from "../../utils/dates"
import { scheduleFor } from "../../utils/status"
import { useStore } from "../../store"
import { colors, palette } from "../../theme"
import CountStepper from "./CountStepper"
import DateSelector from "./DateSelector"
import styles from "./styles"

const ItemFormPage = ({ navigation, route }) => {
  const items = useStore((s) => s.items)
  const schedules = useStore((s) => s.schedules)
  const selectedDate = useStore((s) => s.selectedDate)
  const createItem = useStore((s) => s.createItem)
  const updateItem = useStore((s) => s.updateItem)
  const discontinueItem = useStore((s) => s.discontinueItem)
  const reorderItems = useStore((s) => s.reorderItems)

  const itemIndex = items.findIndex((i) => i.id === route.params?.itemId)
  const item = items[itemIndex]
  const schedule = item && scheduleFor(schedules, item.id, selectedDate)
  const startDate = route.params?.date ?? selectedDate

  const [title, setTitle] = useState(item?.title ?? "")
  const [minimum, setMinimum] = useState(schedule?.minimum ?? 1)
  const [goal, setGoal] = useState(schedule?.goal ?? 1)
  const [recurring, setRecurring] = useState(true)
  const [dates, setDates] = useState([startDate])

  const canSave = Boolean(title.trim()) && (recurring || dates.length > 0)
  const closeAction = { icon: "close-thick", label: "Close", onPress: navigation.goBack }

  const changeMinimum = (value) => {
    setMinimum(value)
    if (value > goal) setGoal(value)
  }

  const save = async () => {
    const values = { title: title.trim(), minimum, goal }

    if (item) await updateItem(item.id, values)
    else await createItem({ ...values, recurring, dates: recurring ? [startDate] : dates })

    navigation.goBack()
  }

  const moveItem = (offset) => {
    const ids = items.map((i) => i.id).filter((id) => id !== item.id)
    ids.splice(itemIndex + offset, 0, item.id)
    reorderItems(ids)
  }

  const confirmDiscontinue = () => {
    const fromDay = formatDayLabel(selectedDate)
    const message = `It won't appear from ${fromDay} on. Past days keep their history.`

    const discontinue = async () => {
      await discontinueItem(item.id)
      navigation.goBack()
    }

    Alert.alert(`Discontinue ${item.title}?`, message, [
      { text: "Cancel", style: "cancel" },
      { text: "Discontinue", style: "destructive", onPress: discontinue },
    ])
  }

  return (
    <SafeAreaView style={styles.page} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <PageHeader title={item ? "Edit item" : "New item"} action={closeAction} />

        <Text style={styles.fieldLabel}>Title</Text>
        <TextInput
          style={styles.textInput}
          value={title}
          onChangeText={setTitle}
          placeholder="What are you tracking?"
          placeholderTextColor={colors.text.disabled}
        />

        <CountStepper label="Minimum" value={minimum} min={1} onChange={changeMinimum} />
        <CountStepper label="Goal" value={goal} min={minimum} onChange={setGoal} />

        {!item && (
          <View style={styles.section}>
            <Pressable
              style={styles.recurringToggle}
              onPress={() => setRecurring(!recurring)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: recurring }}
            >
              <MaterialCommunityIcons
                name={recurring ? "checkbox-marked" : "checkbox-blank-outline"}
                size={30}
                color={recurring ? palette.jade : colors.text.secondary}
              />
              <Text style={styles.recurringLabel}>Recurring</Text>
            </Pressable>

            {recurring ? (
              <Text style={styles.helperText}>Every day from {formatDayLabel(startDate)}</Text>
            ) : (
              <DateSelector dates={dates} onChange={setDates} />
            )}
          </View>
        )}

        {item && (
          <View style={styles.section}>
            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.secondaryButton, itemIndex === 0 && styles.disabled]}
                disabled={itemIndex === 0}
                onPress={() => moveItem(-1)}
              >
                <MaterialCommunityIcons
                  name="arrow-up-bold"
                  size={24}
                  color={colors.text.primary}
                />
                <Text style={styles.secondaryButtonText}>Move up</Text>
              </Pressable>

              <Pressable
                style={[styles.secondaryButton, itemIndex === items.length - 1 && styles.disabled]}
                disabled={itemIndex === items.length - 1}
                onPress={() => moveItem(1)}
              >
                <MaterialCommunityIcons
                  name="arrow-down-bold"
                  size={24}
                  color={colors.text.primary}
                />
                <Text style={styles.secondaryButtonText}>Move down</Text>
              </Pressable>
            </View>

            <Pressable style={styles.secondaryButton} onPress={confirmDiscontinue}>
              <MaterialCommunityIcons
                name="archive-arrow-down"
                size={24}
                color={colors.text.primary}
              />
              <Text style={styles.secondaryButtonText}>Discontinue</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      <Pressable
        style={[styles.saveButton, !canSave && styles.disabled]}
        disabled={!canSave}
        onPress={save}
      >
        <Text style={styles.saveButtonText}>Save</Text>
      </Pressable>
    </SafeAreaView>
  )
}

export default ItemFormPage
