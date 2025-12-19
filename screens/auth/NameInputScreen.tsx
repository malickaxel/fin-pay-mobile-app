"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from "react-native"

interface NameInputScreenProps {
  onComplete: () => void
}

export default function NameInputScreen({ onComplete }: NameInputScreenProps) {
  const [name, setName] = useState("")

  const handleValidate = () => {
    if (name.trim().length > 0) {
      onComplete()
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Bienvenue sur Finpay</Text>
        <Text style={styles.subtitle}>Apprenons à nous connaitre ! Veuillez entrer votre nom complet</Text>

        <Text style={styles.label}>Entrez votre nom complet</Text>

        <TextInput
          style={styles.input}
          placeholder="Nom complet"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoCorrect={false}
        />

        <TouchableOpacity
          style={[styles.button, name.trim().length === 0 && styles.buttonDisabled]}
          onPress={handleValidate}
          disabled={name.trim().length === 0}
        >
          <Text style={styles.buttonText}>Valider</Text>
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
  backButton: {
    position: "absolute",
    top: 20,
    left: 24,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    fontSize: 28,
    color: "#1E1E2D",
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
  label: {
    fontSize: 14,
    color: "#6E6E73",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    color: "#1E1E2D",
    marginBottom: 32,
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
