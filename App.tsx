import { enableScreens } from 'react-native-screens'
enableScreens() // 🔴 OBLIGATOIRE AVANT TOUT

import React, { useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { Ionicons } from '@expo/vector-icons'

// Auth Screens
import PhoneInputScreen from './screens/auth/PhoneInputScreen'
import OTPScreen from './screens/auth/OTPScreen'
import NameInputScreen from './screens/auth/NameInputScreen'

// Onboarding
import OnboardingScreen from './screens/onboarding/OnboardingScreen'

// Main Screens
import HomeScreen from './screens/main/HomeScreen'
import ChatbotScreen from './screens/main/ChatbotScreen'
import BudgetScreen from './screens/main/BudgetScreen'
import InvestScreen from './screens/main/InvestScreen'
import BadgesScreen from './screens/main/BadgesScreen'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any

          if (route.name === 'Accueil') {
            iconName = focused ? 'home' : 'home-outline'
          } else if (route.name === 'Chatbot') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline'
          } else if (route.name === 'Budget') {
            iconName = focused ? 'pie-chart' : 'pie-chart-outline'
          } else if (route.name === 'Investir') {
            iconName = focused ? 'trending-up' : 'trending-up-outline'
          } else if (route.name === 'Badges') {
            iconName = focused ? 'trophy' : 'trophy-outline'
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#8E8E93',
        headerShown: false,
        tabBarStyle: {
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
        },
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Chatbot" component={ChatbotScreen} />
      <Tab.Screen name="Budget" component={BudgetScreen} />
      <Tab.Screen name="Investir" component={InvestScreen} />
      <Tab.Screen name="Badges" component={BadgesScreen} />
    </Tab.Navigator>
  )
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false)

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />

        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isAuthenticated ? (
            <>
              <Stack.Screen name="PhoneInput">
                {(props) => (
                  <PhoneInputScreen {...props} onComplete={() => {}} />
                )}
              </Stack.Screen>

              <Stack.Screen name="OTP">
                {(props) => (
                  <OTPScreen {...props} onComplete={() => {}} />
                )}
              </Stack.Screen>

              <Stack.Screen name="NameInput">
                {(props) => (
                  <NameInputScreen
                    {...props}
                    onComplete={() => setIsAuthenticated(true)}
                  />
                )}
              </Stack.Screen>
            </>
          ) : !hasCompletedOnboarding ? (
            <Stack.Screen name="Onboarding">
              {(props) => (
                <OnboardingScreen
                  {...props}
                  onComplete={() => setHasCompletedOnboarding(true)}
                />
              )}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="MainApp" component={MainTabs} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
