import { useEffect } from "react"
import { StatusBar } from "expo-status-bar"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { DarkTheme, NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import CalendarPage from "./src/pages/CalendarPage"
import DailyPage from "./src/pages/DailyPage"
import ItemFormPage from "./src/pages/ItemFormPage"
import { todayKey } from "./src/utils/dates"
import { useStore } from "./src/store"
import { colors, fontSize } from "./src/theme"

const Stack = createNativeStackNavigator()
const Tabs = createBottomTabNavigator()

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background.page,
    card: colors.background.tabBar,
    border: colors.border.divider,
    primary: colors.text.primary,
    text: colors.text.primary,
  },
}

const stackOptions = {
  contentStyle: { backgroundColor: colors.background.page },
}

const tabOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.text.primary,
  tabBarInactiveTintColor: colors.text.secondary,
  tabBarLabelStyle: { fontSize: fontSize.tabLabel },
}

const tabIcon = (name) => {
  return ({ color, size }) => <Ionicons name={name} color={color} size={size} />
}

const TabPages = () => {
  const setSelectedDate = useStore((s) => s.setSelectedDate)

  return (
    <Tabs.Navigator screenOptions={tabOptions}>
      <Tabs.Screen
        name="Daily"
        component={DailyPage}
        options={{ tabBarIcon: tabIcon("checkbox-outline") }}
        listeners={{ tabPress: () => setSelectedDate(todayKey()) }}
      />
      <Tabs.Screen
        name="Calendar"
        component={CalendarPage}
        options={{ tabBarIcon: tabIcon("calendar-outline") }}
      />
    </Tabs.Navigator>
  )
}

const App = () => {
  const initialize = useStore((s) => s.initialize)
  const loading = useStore((s) => s.loading)

  useEffect(() => {
    initialize()
  }, [initialize])

  if (loading) return null

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator screenOptions={stackOptions}>
          <Stack.Screen name="Tabs" component={TabPages} options={{ headerShown: false }} />
          <Stack.Screen
            name="ItemForm"
            component={ItemFormPage}
            options={{ animation: "none", headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </SafeAreaProvider>
  )
}

export default App
