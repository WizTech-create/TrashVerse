// import { Ionicons } from "@expo/vector-icons";
// import { ScrollView, StyleSheet, Text, View } from "react-native";

// export default function HomeScreen() {
//   return (
//     <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.appName}>TrashVerse</Text>
//         <Ionicons name="notifications-outline" size={24} color="#000" />
//       </View>

//       {/* Location */}
//       <View style={styles.locationBox}>
//         <Ionicons name="location-outline" size={16} color="#4CAF50" />
//         <Text style={styles.locationText}>Abu South, 445677</Text>
//       </View>

//       {/* Recycling Guide */}
//       <Text style={styles.sectionTitle}>Recycling Guide</Text>
//       <View style={styles.guideRow}>
//         <GuideItem icon="beer-outline" />
//         <GuideItem icon="document-text-outline" />
//         <GuideItem icon="shirt-outline" />
//         <GuideItem icon="hardware-chip-outline" />
//         <GuideItem icon="leaf-outline" />
//       </View>

//       {/* Stats */}
//       <View style={styles.statsRow}>
//         <StatCard value="₦1,000" label="Earned so far" />
//         <StatCard value="9" label="Pickups" />
//         <StatCard value="~30kg" label="Waste" />
//         <StatCard value="~0kg" label="CO₂ Averted" />
//       </View>

//       {/* Promo */}
//       <View style={styles.promoBox}>
//         <Text style={styles.promoTitle}>Recycle Today</Text>
//         <Text style={styles.promoText}>Earn 100 points</Text>
//       </View>

//     </ScrollView>
//   );
// }
// type GuideItemProps = {
//   icon: keyof typeof Ionicons.glyphMap;
// };

// function GuideItem({ icon }: GuideItemProps) {
//   return (
//     <View style={styles.guideItem}>
//       <Ionicons name={icon} size={22} color="#2E7D32" />
//     </View>
//   );
// }

// type StatCardProps = {
//   value: string;
//   label: string;
// };

// function StatCard({ value, label }: StatCardProps) {
//   return (
//     <View style={styles.statCard}>
//       <Text style={styles.statValue}>{value}</Text>
//       <Text style={styles.statLabel}>{label}</Text>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//     padding: 16,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   appName: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#2E7D32",
//   },
//   locationBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F1F8E9",
//     padding: 10,
//     borderRadius: 10,
//     marginBottom: 16,
//   },
//   locationText: {
//     marginLeft: 8,
//     color: "#388E3C",
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginBottom: 10,
//   },
//   guideRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 20,
//   },
//   guideItem: {
//     backgroundColor: "#E8F5E9",
//     padding: 14,
//     borderRadius: 12,
//   },
//   statsRow: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   statCard: {
//     width: "48%",
//     backgroundColor: "#F9FBE7",
//     padding: 16,
//     borderRadius: 14,
//     marginBottom: 12,
//   },
//   statValue: {
//     fontSize: 16,
//     fontWeight: "700",
//   },
//   statLabel: {
//     fontSize: 13,
//     color: "#666",
//     marginTop: 4,
//   },
//   promoBox: {
//     backgroundColor: "#AED581",
//     padding: 20,
//     borderRadius: 18,
//     marginTop: 10,
//   },
//   promoTitle: {
//     fontSize: 16,
//     fontWeight: "700",
//   },
//   promoText: {
//     marginTop: 4,
//   },
// });
