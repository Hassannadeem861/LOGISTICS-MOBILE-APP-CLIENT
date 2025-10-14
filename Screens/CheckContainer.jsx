import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Platform,
} from "react-native";
import Api from "../Utils/Api.js";
import ShowToast, { showToast } from "../Components/showToast";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
// import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

const ChechContainer = () => {
  const [containerData, setContainerData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [containerId, setContainerId] = useState("");
  const [searched, setSearched] = useState(false);


  const searchContainerTrackingId = async () => {
    if (containerId.trim() === "") {
      showToast("error", "Field Required", "Please enter container id");
      return;
    }

    setLoading(true);
    setSearched(true);

    try {
      const response = await Api.get(`/api/container/${containerId}`);
      // console.log("Response in container", response);
      setContainerData(response?.data?.data?.items || []);
    } catch (error) {
      ShowToast(
        "error",
        "Container API Failed",
        error.response?.data?.message || "Internal server error"
      );
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      id: 1,
      title: "Picked from Supplier",
      hindiTitle: "Supplier se saman pick hua",
      description: "Your order has been collected from the supplier",
      time: "10:30 AM",
      icon: "inventory",
      completed: true,
    },
    {
      id: 2,
      title: "Loaded on Ship",
      hindiTitle: "Ship pe load hua",
      description: "Your order has been loaded onto the vessel",
      time: "12:45 PM",
      icon: "local-shipping",
      completed: true,
    },
    {
      id: 3,
      title: "In Transit",
      hindiTitle: "Transit mein hai",
      description: "Your order is now in transit",
      time: "02:30 PM",
      icon: "flight",
      completed: true,
    },
    {
      id: 4,
      title: "Arrived at Port",
      hindiTitle: "Port pe pohanch gaya",
      description: "Your order has arrived at the destination port",
      time: "08:15 AM",
      icon: "anchor",
      completed: true,
    },
    {
      id: 5,
      title: "Transferred to Govt Warehouse",
      hindiTitle: "Govt warehouse mein gaya",
      description: "Your order is being processed at customs",
      time: "10:00 AM",
      icon: "warehouse",
      completed: false,
    },
    {
      id: 6,
      title: "Sent to Local Warehouse",
      hindiTitle: "Local warehouse mein gaya",
      description: "Your order is being routed to local facility",
      time: "",
      icon: "store",
      completed: false,
    },
    {
      id: 7,
      title: "Delivered to Client",
      hindiTitle: "Client ko deliver hua",
      description: "Your order has been delivered",
      time: "",
      icon: "package",
      completed: false,
    },
  ];

  const renderItem = ({ item }) => {
    // console.log("item: ", item);
    
    return (
      <View style={styles.card}>
        <Text style={styles.title}>📦 Name: {item.name || "N/A"}</Text>
        <Text style={styles.details}>
          🧾 Specification: {item.specification || "N/A"}
        </Text>
        <Text style={styles.details}>
          🔢 Quantity: {item.quantity || "N/A"}
        </Text>

        {/* Tracking Timeline */}
        <View style={styles.timelineContainer}>
          <Text style={styles.sectionTitle}>Tracking Status</Text>
          {steps.map((step) => (
            <View key={step.id} style={styles.stepContainer}>
              <View style={styles.stepIconContainer}>
                <View
                  style={[
                    styles.stepLine,
                    step.id !== 1 && styles.stepLineTop,
                    step.id !== steps.length && styles.stepLineBottom,
                  ]}
                />
                <View
                  style={[
                    styles.iconCircle,
                    step.completed ? styles.completedIcon : styles.pendingIcon,
                  ]}
                >
                  <Ionicons
                    name={step.icon}
                    size={20}
                    color={step.completed ? "#fff" : "#5063BF"}
                  />
                </View>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
                {step.time ? (
                  <View style={styles.timeBadge}>
                    <Text style={styles.timeText}>{step.time}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
    
      {/* Search Box */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Enter your container ID"
          placeholderTextColor="#8E8E93"
          value={containerId}
          onChangeText={setContainerId}
        />

        <TouchableOpacity
          style={styles.searchButton}
          onPress={searchContainerTrackingId}
        >
          <LinearGradient
            colors={["#5063BF", "#5063BF"]}
            style={styles.gradient}
          >
            <Ionicons name="search" size={20} color="#fff" />
            <Text style={styles.searchButtonText}>Search</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* List or Loader */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#5063BF"
          style={{ marginTop: 40 }}
        />
      ) : (
        <FlatList
          data={containerData}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            searched && (
              <View style={styles.emptyState}>
                <Ionicons name="alert-circle-outline" size={48} color="#ccc" />
                <Text style={styles.emptyText}>No container found</Text>
              </View>
            )
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  searchContainer: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#C6C6C8",
  },
  searchInput: {
    flex: 1,
    height: 45,
    backgroundColor: "#E5E5EA",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#000000",
  },
  searchButton: {
    marginLeft: 10,
    justifyContent: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
  gradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  searchButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 5,
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    fontWeight: "600",
    fontSize: 16,
    color: "#000000",
    marginBottom: 5,
  },
  details: {
    fontSize: 14,
    color: "#444",
    marginBottom: 3,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    marginTop: 10,
  },

  // Tracking Timeline Styles
  timelineContainer: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#5063BF",
    marginBottom: 10,
  },
  stepContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  stepIconContainer: {
    width: 40,
    alignItems: "center",
    position: "relative",
  },
  stepLine: {
    position: "absolute",
    width: 2,
    backgroundColor: "#E5E5EA",
    left: 19,
  },
  stepLineTop: {
    top: 0,
    height: 20,
  },
  stepLineBottom: {
    bottom: 0,
    height: "100%",
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  completedIcon: {
    backgroundColor: "#5063BF",
  },
  pendingIcon: {
    backgroundColor: "#E5E5EA",
    borderWidth: 2,
    borderColor: "#5063BF",
  },
  stepContent: {
    flex: 1,
    marginLeft: 10,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 5,
  },
  stepDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  timeBadge: {
    backgroundColor: "#F5F5F7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  timeText: {
    fontSize: 12,
    color: "#5063BF",
    fontWeight: "500",
  },
});

export default ChechContainer;
