import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Api from "../Utils/Api";
import ShowToast, { showToast } from "../Components/showToast";

const Shipment = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [containerId, setContainerId] = useState("");
  const [searched, setSearched] = useState(false);
  // console.log("containerId: ", containerId);

  const searchShipmentTrackingId = async () => {
    if (containerId.trim() === "") {
      showToast(
        "error",
        "Field Required",
        "Please enter both tracking ID and receipt number"
      );
      return;
    }

    const parts = containerId.trim().split(/[\s,]+/); // split by space or comma
    let trackingId = "";
    let receiptNo = "";

    parts.forEach((part) => {
      if (/^RCPT-\d+$/i.test(part)) {
        receiptNo = part; // match RCPT- format
      } else if (/^\d+$/.test(part)) {
        trackingId = part; // pure number = tracking id
      }
    });

    if (!trackingId && !receiptNo) {
      showToast("error", "Invalid Format", "Enter like: RCPT-231 456789");
      return;
    }

    setLoading(true);
    setSearched(true);

    try {
      const response = await Api.get(
        `/api/shipments?${
          trackingId ? `shipment_tracking_id=${trackingId}&` : ""
        }${receiptNo ? `recipt_no=${receiptNo}` : ""}`
      );
      setShipments(response?.data?.data || []);
    } catch (error) {
      ShowToast(
        "error",
        "Shipment API Failed",
        error.response?.data?.message || "Internal server error"
      );
      setShipments([]);
    } finally {
      setLoading(false);
    }
  };

   const formatData = (dateStr) => {
    const nowDate = new Date(dateStr);
    // console.log("newDate: ", newDate);

    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true, // 12-hour format with AM/PM
    };

    console.log("options: ", options);

    return nowDate.toLocaleString("en-US", options);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>
        📦 Shipment ID: {item.shipment_tracking_id || "N/A"}
      </Text>
      <Text style={styles.details}>🚚 Receipt No: {item.recipt_no || "N/A"}</Text>
      <Text style={styles.details}>📍 Marka: {item.marka || "N/A"}</Text>
      <Text style={styles.details}>📅 Created At: {formatData(item.created_at) || "N/A"}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Search Box */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Enter your tracking ID"
          placeholderTextColor="#8E8E93"
          value={containerId}
          onChangeText={setContainerId}
        />
       
        <TouchableOpacity
          style={styles.searchButton}
          onPress={searchShipmentTrackingId}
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
          data={shipments}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            searched && (
              <View style={styles.emptyState}>
                <Ionicons name="alert-circle-outline" size={48} color="#ccc" />
                <Text style={styles.emptyText}>No shipment found</Text>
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
});

export default Shipment;
