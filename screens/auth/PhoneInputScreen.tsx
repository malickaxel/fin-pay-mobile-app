"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from "react-native"
import { useNavigation } from "@react-navigation/native"

interface PhoneInputScreenProps {
  onComplete: () => void
}

export default function PhoneInputScreen({ onComplete }: PhoneInputScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const navigation = useNavigation()

  const handleContinue = () => {
    if (phoneNumber.length >= 8) {
      navigation.navigate("OTP" as never)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>F</Text>
          </View>
        </View>

        <Text style={styles.title}>Bienvenue sur Finpay</Text>
        <Text style={styles.subtitle}>Veuillez saisir votre numéro de téléphone ci-dessous</Text>

        <View style={styles.inputContainer}>
          <View style={styles.countryCode}>
            <Text style={styles.flag}>🇨🇮</Text>
            <Text style={styles.code}>+225</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="XX XX XX XX"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            maxLength={10}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, phoneNumber.length < 8 && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={phoneNumber.length < 8}
        >
          <Text style={styles.buttonText}>Se Connecter</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: "#1E1E2D",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E1E2D",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: "#6E6E73",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 12,
  },
  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    gap: 8,
  },
  flag: {
    fontSize: 24,
  },
  code: {
    fontSize: 16,
    color: "#1E1E2D",
    fontWeight: "600",
  },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    color: "#1E1E2D",
  },
  button: {
    backgroundColor: "#1E1E2D",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
})
