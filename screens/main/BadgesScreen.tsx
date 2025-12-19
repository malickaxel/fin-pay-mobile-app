import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from "react-native"
import { Ionicons } from "@expo/vector-icons"

export default function BadgesScreen() {
  const badges = [
    {
      id: "1",
      name: "Premier Pas",
      description: "Complétez votre premier défi d'épargne",
      icon: "footsteps",
      earned: true,
      color: "#00D9C0",
    },
    {
      id: "2",
      name: "Épargnant",
      description: "Épargnez pendant 7 jours consécutifs",
      icon: "calendar",
      earned: true,
      color: "#8B9FFF",
    },
    {
      id: "3",
      name: "Investisseur",
      description: "Faites votre premier investissement",
      icon: "trending-up",
      earned: false,
      color: "#FF6B35",
    },
    {
      id: "4",
      name: "Budget Master",
      description: "Respectez votre budget pendant 30 jours",
      icon: "checkmark-circle",
      earned: false,
      color: "#FFD93D",
    },
  ]

  const challenges = [
    {
      id: "1",
      name: "Défi 30 jours",
      progress: 15,
      total: 30,
      reward: "5.000 FCFA",
    },
    {
      id: "2",
      name: "Épargne hebdomadaire",
      progress: 3,
      total: 4,
      reward: "Badge spécial",
    },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Badges & Défis</Text>
          <View style={styles.pointsBadge}>
            <Ionicons name="star" size={16} color="#FFD93D" />
            <Text style={styles.pointsText}>250 pts</Text>
          </View>
        </View>

        {/* Badges Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vos Badges</Text>
          <View style={styles.badgesGrid}>
            {badges.map((badge) => (
              <View key={badge.id} style={[styles.badgeCard, !badge.earned && styles.badgeCardLocked]}>
                <View style={[styles.badgeIcon, { backgroundColor: badge.earned ? badge.color : "#E5E5EA" }]}>
                  <Ionicons name={badge.icon as any} size={32} color={badge.earned ? "#FFFFFF" : "#8E8E93"} />
                </View>
                <Text style={styles.badgeName}>{badge.name}</Text>
                <Text style={styles.badgeDescription}>{badge.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Challenges Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Défis en cours</Text>
          {challenges.map((challenge) => (
            <View key={challenge.id} style={styles.challengeCard}>
              <View style={styles.challengeHeader}>
                <Text style={styles.challengeName}>{challenge.name}</Text>
                <Text style={styles.challengeReward}>{challenge.reward}</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${(challenge.progress / challenge.total) * 100}%` }]} />
              </View>
              <Text style={styles.progressText}>
                {challenge.progress} / {challenge.total} jours
              </Text>
            </View>
          ))}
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
  pointsBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  pointsText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E1E2D",
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E1E2D",
    marginBottom: 16,
  },
  badgesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  badgeCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  badgeCardLocked: {
    opacity: 0.6,
  },
  badgeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  badgeName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E1E2D",
    textAlign: "center",
    marginBottom: 6,
  },
  badgeDescription: {
    fontSize: 12,
    color: "#6E6E73",
    textAlign: "center",
    lineHeight: 16,
  },
  challengeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  challengeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  challengeName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E1E2D",
  },
  challengeReward: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B35",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E5E5EA",
    borderRadius: 4,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#00D9C0",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 13,
    color: "#6E6E73",
  },
})
