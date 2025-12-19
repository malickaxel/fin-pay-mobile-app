import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileIcon}>
            <Text style={styles.profileInitial}>U</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#1E1E2D" />
          </TouchableOpacity>
        </View>

        {/* Greeting */}
        <Text style={styles.greeting}>Bonjour, Uriel</Text>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Suivi Moov Monkey</Text>
            <View style={styles.mobileMoneyIcon}>
              <View style={[styles.iconBar, { backgroundColor: "#FF6B35" }]} />
              <View style={[styles.iconBar, { backgroundColor: "#1E1E2D" }]} />
            </View>
          </View>
          <Text style={styles.balanceAmount}>47.000Frs</Text>
          <View style={styles.balanceActions}>
            <TouchableOpacity style={styles.categorizeButton}>
              <Text style={styles.categorizeButtonText}>+ Catégoriser</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.finpayLink}>Finpay</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Ionicons name="calculator-outline" size={24} color="#FF6B35" />
            </View>
            <Text style={styles.actionLabel}>Simulateur</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Ionicons name="trending-up-outline" size={24} color="#FF6B35" />
            </View>
            <Text style={styles.actionLabel}>Investir</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Ionicons name="trophy-outline" size={24} color="#FF6B35" />
            </View>
            <Text style={styles.actionLabel}>Badges</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Ionicons name="pie-chart-outline" size={24} color="#FF6B35" />
            </View>
            <Text style={styles.actionLabel}>Budget</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Transaction */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Récent</Text>
          <TouchableOpacity style={styles.transactionCard}>
            <View style={styles.transactionIcon}>
              <Ionicons name="chatbubble" size={20} color="#FFFFFF" />
            </View>
            <View style={styles.transactionDetails}>
              <Text style={styles.transactionTitle}>Dossier Avec Fyn</Text>
              <Text style={styles.transactionDate}>Défi 30 jours d'épargne</Text>
              <Text style={styles.transactionDescription}>Entrez pour un challenge et épargne plus récemment</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6E6E73" />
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
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1E1E2D",
    alignItems: "center",
    justifyContent: "center",
  },
  profileInitial: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  notificationButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E1E2D",
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  balanceCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  balanceLabel: {
    fontSize: 14,
    color: "#6E6E73",
  },
  mobileMoneyIcon: {
    flexDirection: "row",
    gap: 4,
  },
  iconBar: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#1E1E2D",
    marginBottom: 20,
  },
  balanceActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categorizeButton: {
    backgroundColor: "#1E1E2D",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  categorizeButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  finpayLink: {
    color: "#FF6B35",
    fontSize: 14,
    fontWeight: "600",
  },
  quickActions: {
    flexDirection: "row",
    paddingHorizontal: 24,
    marginBottom: 32,
    gap: 16,
  },
  actionButton: {
    flex: 1,
    alignItems: "center",
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  actionLabel: {
    fontSize: 12,
    color: "#1E1E2D",
    textAlign: "center",
  },
  section: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E1E2D",
    marginBottom: 16,
  },
  transactionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E1E2D",
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 13,
    color: "#6E6E73",
    marginBottom: 4,
  },
  transactionDescription: {
    fontSize: 12,
    color: "#8E8E93",
    lineHeight: 16,
  },
})
