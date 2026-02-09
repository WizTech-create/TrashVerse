import { Tabs } from "expo-router";
import { View, StyleSheet } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="home-outline"
              size={24}
              color={focused ? "#FFFFFF" : "#D9F99D"}
            />
          ),
        }}
      />

      {/* History */}
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="history"
              size={24}
              color={focused ? "#FFFFFF" : "#D9F99D"}
            />
          ),
        }}
      />

      {/* Scan (CENTER BUTTON) */}
      <Tabs.Screen
        name="scan"
        options={{
          tabBarIcon: () => (
            <View style={styles.scanButton}>
              <Ionicons name="scan" size={26} color="#65A30D" />
            </View>
          ),
        }}
      />

      {/* Analytics */}
      <Tabs.Screen
        name="analytics"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="stats-chart-outline"
              size={24}
              color={focused ? "#FFFFFF" : "#D9F99D"}
            />
          ),
        }}
      />

      {/* Rewards */}
      <Tabs.Screen
        name="rewards"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="gift-outline"
              size={24}
              color={focused ? "#FFFFFF" : "#D9F99D"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#84CC16",
    height: 70,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    position: "absolute",
  },

  scanButton: {
    width: 56,
    height: 56,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    elevation: 5,
  },
});
