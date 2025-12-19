import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"

export default function InvestScreen() {
  const investmentOptions = [
    {
      id: "1",
      name: "Marchés Boursiers",
      description: "Investissez dans les actions et ETFs",
      icon: "trending-up",
      color: "#00D9C0",
    },
    {
      id: "2",
      name: "Fonds Communs",
      description: "Diversifiez avec des FCP",
      icon: "pie-chart",
      color: "#8B9FFF",
    },
    {
      id: "3",
      name: "Crypto-actifs",
      description: "Bitcoin, Ethereum et plus",
      icon: "logo-bitcoin",
      color: "#FF6B35",
    },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Fyn Invest</Text>
          <TouchableOpacity>
            <Ionicons name="help-circle-outline" size={24} color="#1E1E2D" />
          </TouchableOpacity>
        </View>

        {/* Portfolio Summary */}
        <View style={styles.portfolioCard}>
          <Text style={styles.portfolioLabel}>Votre Portefeuille</Text>
          <Text style={styles.portfolioAmount}>0 FCFA</Text>
          <Text style={styles.portfolioSubtext}>Commencez à investir aujourd'hui</Text>
        </View>

        {/* Investment Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Où investir ?</Text>

          {investmentOptions.map((option) => (
            <TouchableOpacity key={option.id} style={styles.optionCard}>
              <View style={[styles.optionIcon, { backgroundColor: option.color }]}>
                <Ionicons name={option.icon as any} size={28} color="#FFFFFF" />
              </View>
              <View style={styles.optionDetails}>
                <Text style={styles.optionName}>{option.name}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#6E6E73" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Shadow Invest Feature */}
        <View style={styles.featureCard}>
          <View style={styles.featureBadge}>
            <Text style={styles.featureBadgeText}>NOUVEAU</Text>
          </View>
          <Text style={styles.featureTitle}>Shadow Invest</Text>
          <Text style={styles.featureDescription}>
            Investissez automatiquement vos petits montants résiduels sans impact sur votre budget quotidien.
          </Text>
          <TouchableOpacity style={styles.featureButton}>
            <Text style={styles.featureButtonText}>En savoir plus</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E1E2D",
  },
  portfolioCard: {
    backgroundColor: "#1E1E2D",
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 32,
    marginBottom: 32,
    alignItems: "center",
  },
  portfolioLabel: {
    fontSize: 14,
    color: "#8E8E93",
    marginBottom: 12,
  },
  portfolioAmount: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  portfolioSubtext: {
    fontSize: 14,
    color: "#8E8E93",
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E1E2D",
    marginBottom: 16,
  },
  optionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  optionDetails: {
    flex: 1,
  },
  optionName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E1E2D",
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
    color: "#6E6E73",
  },
  featureCard: {
    backgroundColor: "#FF6B35",
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  featureBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
  },
  featureBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  featureTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  featureDescription: {
    fontSize: 15,
    color: "#FFFFFF",
    lineHeight: 22,
    marginBottom: 20,
  },
  featureButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  featureButtonText: {
    color: "#FF6B35",
    fontSize: 16,
    fontWeight: "600",
  },
})
