import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, Dimensions } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LineChart } from "react-native-chart-kit"

const { width } = Dimensions.get("window")

export default function BudgetScreen() {
  const chartData = {
    labels: ["Jan", "Fev", "Mar", "Avr"],
    datasets: [
      {
        data: [20, 45, 28, 50, 35, 60, 45],
        color: (opacity = 1) => `rgba(30, 30, 45, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  }

  const budgetItems = [
    {
      id: "1",
      name: "Transport",
      amount: "-28.000 Frs",
      category: "Rental Moov",
      color: "#FF6B35",
      icon: "car-outline",
    },
    {
      id: "2",
      name: "Manger",
      amount: "-2.000 Frs",
      category: "Rental Moov",
      color: "#1E1E2D",
      icon: "fast-food-outline",
    },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={24} color="#1E1E2D" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Budget Mensuel</Text>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={24} color="#1E1E2D" />
          </TouchableOpacity>
        </View>

        {/* Chart Card */}
        <View style={styles.chartCard}>
          <Text style={styles.chartLabel}>6k</Text>
          <LineChart
            data={chartData}
            width={width - 80}
            height={180}
            chartConfig={{
              backgroundColor: "#FFFFFF",
              backgroundGradientFrom: "#FFFFFF",
              backgroundGradientTo: "#FFFFFF",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(30, 30, 45, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(110, 110, 115, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: "0",
              },
              propsForBackgroundLines: {
                strokeDasharray: "",
                stroke: "#E5E5EA",
              },
            }}
            bezier
            style={styles.chart}
            withVerticalLabels={true}
            withHorizontalLabels={false}
            withInnerLines={true}
            withOuterLines={false}
            withVerticalLines={false}
            withHorizontalLines={true}
          />

          {/* Budget Summary */}
          <View style={styles.budgetSummary}>
            <Text style={styles.budgetLabel}>Budget Pour Septembre</Text>
            <Text style={styles.budgetAmount}>15.000Frs</Text>
          </View>
        </View>

        {/* Budget List */}
        <View style={styles.budgetList}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Votre Budget</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllLink}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          {budgetItems.map((item) => (
            <View key={item.id} style={styles.budgetItem}>
              <View style={styles.budgetItemLeft}>
                <View style={[styles.itemIcon, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon as any} size={20} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                </View>
              </View>
              <Text style={styles.itemAmount}>{item.amount}</Text>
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E1E2D",
  },
  chartCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  chartLabel: {
    fontSize: 12,
    color: "#6E6E73",
    marginBottom: 8,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  budgetSummary: {
    backgroundColor: "#1E1E2D",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  budgetLabel: {
    fontSize: 14,
    color: "#FFFFFF",
  },
  budgetAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  budgetList: {
    paddingHorizontal: 24,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E1E2D",
  },
  viewAllLink: {
    fontSize: 14,
    color: "#FF6B35",
    fontWeight: "600",
  },
  budgetItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  budgetItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  itemIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E1E2D",
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 13,
    color: "#6E6E73",
  },
  itemAmount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E1E2D",
  },
})
