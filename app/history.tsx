// import React from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Image,
//   TextInput,
//   TouchableOpacity,
// } from "react-native";
// import { AntDesign } from "@expo/vector-icons";
// import { useRouter } from "expo-router";

// const historyData = [
//   {
//     id: "1",
//     title: "Food waste",
//     weight: "Today 5kg",
//     image: require("../assets/images/Frame 10.png"),
//   },
//   {
//     id: "2",
//     title: "Plastic waste",
//     weight: "Today 18kg",
//     image: require("../assets/images/Frame 11.png"),
//   },
//   {
//     id: "3",
//     title: "Plastic waste",
//     weight: "Today 14kg",
//     image: require("../assets/images/Frame 12.png"),
//   },
//   {
//     id: "4",
//     title: "Electronic waste",
//     weight: "Today 20kg",
//     image: require("../assets/images/Frame 13.png"),
//   },
//   {
//     id: "5",
//     title: "Paper waste",
//     weight: "Today 25kg",
//     image: require("../assets/images/Frame 14.png"),
//   },
//   {
//     id: "6",
//     title: "Carton waste",
//     weight: "Today 9kg",
//     image: require("../assets/images/Frame 15.png"),
//   },
// ];

// export default function HistoryScreen() {
//   const router = useRouter();

//   const renderItem = ({ item }: any) => (
//     <View style={styles.card}>
//       <Image source={item.image} style={styles.image} />
//       <Text style={styles.title}>{item.title}</Text>
//       <View style={styles.badge}>
//         <Text style={styles.badgeText}>{item.weight}</Text>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => router.back()}>
//           <AntDesign name="arrow-left" size={22} color="#000" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>History</Text>
//       </View>

//       {/* Search */}
//       <View style={styles.searchBox}>
//         <AntDesign name="search" size={18} color="#9CA3AF" />
//         <TextInput
//           placeholder="Search scrap rate"
//           style={styles.searchInput}
//         />
//       </View>

//       {/* Grid */}
//       <FlatList
//         data={historyData}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//         numColumns={2}
//         columnWrapperStyle={{ justifyContent: "space-between" }}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: 30 }}
//       />
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     paddingHorizontal: 16,
//   },

//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//     marginTop: 16,
//     marginBottom: 16,
//   },

//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "600",
//   },

//   searchBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F3F4F6",
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     height: 44,
//     marginBottom: 16,
//   },

//   searchInput: {
//     marginLeft: 8,
//     flex: 1,
//     fontSize: 14,
//   },

//   card: {
//     width: "48%",
//     backgroundColor: "#F0F9E8",
//     borderRadius: 14,
//     padding: 10,
//     marginBottom: 16,
//   },

//   image: {
//     width: "100%",
//     height: 100,
//     borderRadius: 10,
//     resizeMode: "cover",
//   },

//   title: {
//     marginTop: 8,
//     fontSize: 14,
//     fontWeight: "500",
//   },

//   badge: {
//     marginTop: 6,
//     backgroundColor: "#84CC16",
//     paddingVertical: 4,
//     borderRadius: 8,
//     alignItems: "center",
//   },

//   badgeText: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "500",
//   },
// });
