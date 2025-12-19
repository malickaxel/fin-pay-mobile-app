"use client"

import { useState, useRef } from "react"
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from "react-native"

const { width } = Dimensions.get("window")

interface OnboardingScreenProps {
  onComplete: () => void
}

const slides = [
  {
    id: 1,
    title: "Rencontrez FYN.",
    description:
      "Votre nouvelle façon de gérer votre argent commence ici. FYN est l'agent intelligent qui comprend vos besoins, automatise vos finances, et vous accompagne vers vos objectifs. Vous êtes, c'est écouté.",
    image: "/images/image.png",
  },
  {
    id: 2,
    title: "Gérez votre argent en toute simplicité",
    description:
      "FYN combine intelligence artificielle et services financiers pour vous offre une expérience fluide et personnalisée.",
    mascot: true,
  },
]

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollViewRef = useRef<ScrollView>(null)

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1
      setCurrentIndex(nextIndex)
      scrollViewRef.current?.scrollTo({ x: width * nextIndex, animated: true })
    } else {
      onComplete()
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        style={styles.scrollView}
      >
        {slides.map((slide, index) => (
          <View key={slide.id} style={styles.slide}>
            <View style={styles.imageContainer}>
              {slide.mascot ? (
                <View style={styles.mascotContainer}>
                  <View style={styles.mascot}>
                    <Text style={styles.mascotFace}>😊</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.decorativeShapes}>
                  <View style={[styles.shape, styles.shapeOrange]} />
                  <View style={[styles.shape, styles.shapeBlue]} />
                  <View style={[styles.shape, styles.shapeTeal]} />
                </View>
              )}
            </View>

            <View style={styles.content}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.description}>{slide.description}</Text>

              <View style={styles.pagination}>
                {slides.map((_, idx) => (
                  <View key={idx} style={[styles.paginationDot, idx === index && styles.paginationDotActive]} />
                ))}
              </View>

              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonIcon}>→</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: width,
    flex: 1,
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 60,
  },
  decorativeShapes: {
    width: 280,
    height: 280,
    position: "relative",
  },
  shape: {
    position: "absolute",
    borderRadius: 60,
  },
  shapeOrange: {
    width: 140,
    height: 140,
    backgroundColor: "#FF6B35",
    top: 0,
    right: 0,
  },
  shapeBlue: {
    width: 160,
    height: 160,
    backgroundColor: "#8B9FFF",
    bottom: 0,
    right: 60,
  },
  shapeTeal: {
    width: 120,
    height: 120,
    backgroundColor: "#00D9C0",
    bottom: 40,
    left: 0,
  },
  mascotContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  mascot: {
    width: 200,
    height: 200,
    borderRadius: 40,
    backgroundColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
  },
  mascotFace: {
    fontSize: 80,
  },
  content: {
    flex: 1,
    padding: 32,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1E1E2D",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#6E6E73",
    lineHeight: 24,
    flex: 1,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginVertical: 24,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E5E5EA",
  },
  paginationDotActive: {
    backgroundColor: "#1E1E2D",
    width: 24,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1E1E2D",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
  },
  buttonIcon: {
    fontSize: 24,
    color: "#FFFFFF",
  },
})
