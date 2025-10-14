import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Api from "../Utils/Api.js";

const Warehouse = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchWareHouses = async () => {
    setLoading(true);
    try {
      const response = await Api.get(`/api/warehouse`);
      setWarehouses(response?.data?.data || []);
    } catch (error) {
      ShowToast(
        "error",
        "Warehouse API Failed",
        error.response?.data?.message || "Internal server error"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchWareHouses();
  };

  useEffect(() => {
    fetchWareHouses();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity activeOpacity={0.9} style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri:
              "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.7)"]}
          style={styles.imageOverlay}
        />
        <Text style={styles.warehouseName}>{item.name || "N/A"}</Text>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color="#8E8E93" />
          <Text style={styles.address}>{item.address || "N/A"}</Text>
        </View>

        {/* <View style={styles.statusRow}>
          <View style={[styles.statusBadge, 
            { backgroundColor: item.status === 'Active' ? '#E8F5E9' : '#FFEBEE' }]}>
            <Ionicons 
              name={item.status === 'Active' ? 'checkmark-circle' : 'close-circle'} 
              size={14} 
              color={item.status === 'Active' ? '#4CAF50' : '#F44336'} 
            />
            <Text style={[styles.statusText, 
              { color: item.status === 'Active' ? '#4CAF50' : '#F44336' }]}>
              {item.status || 'Inactive'}
            </Text>
          </View>
          
          <Text style={styles.capacity}>
            <Ionicons name="cube-outline" size={14} color="#5063BF" />
            {` ${item.capacity || '0'} units`}
          </Text>
        </View> */}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Warehouse Directory</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={20} color="#5063BF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={warehouses}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#5063BF"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="cube-outline" size={52} color="#E0E0E0" />
            <Text style={styles.emptyText}>No warehouses found</Text>
            <TouchableOpacity
              style={styles.refreshButton}
              onPress={fetchWareHouses}
            >
              <Text style={styles.refreshText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {warehouses.length}{" "}
              {warehouses.length === 1 ? "warehouse" : "warehouses"} listed
            </Text>
          </View>
        }
        ListHeaderComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color="#fff"
              style={styles.loader}
            />
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDEDED",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  filterButton: {
    padding: 8,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    overflow: "hidden",
  },
  imageContainer: {
    height: 160,
    justifyContent: "flex-end",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  warehouseName: {
    position: "absolute",
    bottom: 16,
    left: 16,
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  cardContent: {
    padding: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  address: {
    fontSize: 14,
    color: "#666666",
    marginLeft: 8,
    flex: 1,
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "500",
    marginLeft: 5,
  },
  capacity: {
    fontSize: 13,
    color: "#5063BF",
    fontWeight: "500",
  },
  emptyState: {
    marginTop: 60,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: "#A0A0A0",
    textAlign: "center",
  },
  refreshButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#5063BF",
    borderRadius: 8,
  },
  refreshText: {
    color: "#FFFFFF",
    fontWeight: "500",
  },
  footer: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: "#8E8E93",
  },
  loader: {
    marginVertical: 24,
  },
});

export default Warehouse;
