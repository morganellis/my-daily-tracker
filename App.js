import { useEffect } from "react"
import { StyleSheet } from "react-native"
import { StatusBar } from "expo-status-bar"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { Arimo_400Regular, Arimo_700Bold, useFonts } from "@expo-google-fonts/arimo"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { DarkTheme, NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Celebration from "./src/components/Celebration"
import CalendarPage from "./src/pages/CalendarPage"
import DailyPage from "./src/pages/DailyPage"
import ItemFormPage from "./src/pages/ItemFormPage"
import { todayKey } from "./src/utils/dates"
import { useStore } from "./src/store"
import { colors, fontFamily, fontSize } from "./src/theme"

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
  tabBarLabelStyle: { fontFamily: fontFamily.regular, fontSize: fontSize.tabLabel },
}

const tabIcon = (name) => {
  return ({ color, size }) => <MaterialCommunityIcons name={name} color={color} size={size} />
}

const TabPages = () => {
  const setSelectedDate = useStore((s) => s.setSelectedDate)

  return (
    <Tabs.Navigator screenOptions={tabOptions}>
      <Tabs.Screen
        name="Daily"
        component={DailyPage}
        options={{ tabBarIcon: tabIcon("checkbox-marked-outline") }}
        listeners={{ tabPress: () => setSelectedDate(todayKey()) }}
      />
      <Tabs.Screen
        name="Calendar"
        component={CalendarPage}
        options={{ tabBarIcon: tabIcon("calendar-month-outline") }}
      />
    </Tabs.Navigator>
  )
}

const App = () => {
  const initialize = useStore((s) => s.initialize)
  const loading = useStore((s) => s.loading)
  const [fontsLoaded] = useFonts({ Arimo_400Regular, Arimo_700Bold })

  useEffect(() => {
    initialize()
  }, [initialize])

  if (loading || !fontsLoaded) return null

  return (
    <GestureHandlerRootView style={StyleSheet.absoluteFill}>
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
        <Celebration />
        <StatusBar style="light" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

export default App
