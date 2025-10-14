import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import dummyTracking from "../Utils/dummyHistoryData.js";

const History = () => {
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const filteredData = dummyTracking.filter((item) => {
    const matchesSearch =
      item.item?.toLowerCase().includes(searchText.toLowerCase()) ||
      item.itemId?.toLowerCase().includes(searchText.toLowerCase()) ||
      item.type?.toLowerCase().includes(searchText.toLowerCase());

    const matchesType = filterType === "All" || item.type === filterType;

    return matchesSearch && matchesType;
  });

  const getStatusColor = (status) => {
    const colors = {
      Partial: "#FF9500",
      Deliver: "#34C759",
      GateOut: "#007AFF",
    };
    return colors[status] || "#8E8E93";
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Search + Filter Button */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={18} color="#8E8E93" style={styles.searchIcon} />
          <TextInput
            placeholder="Search history..."
            placeholderTextColor="#8E8E93"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
          />
        </View>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setIsFilterVisible(!isFilterVisible)}
        >
          <Ionicons
            name="filter"
            size={20}
            color={filterType === "All" ? "#8E8E93" : "#007AFF"}
          />
        </TouchableOpacity>
      </View>

      {/* Filter Options */}
      {isFilterVisible && (
        <View style={styles.filterOptions}>
          {["All", "Gate In", "Gate Out"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterOption,
                filterType === type && styles.activeFilter,
              ]}
              onPress={() => setFilterType(type)}
            >
              <Text
                style={[
                  styles.filterText,
                  filterType === type && styles.activeFilterText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* FlatList */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<Text style={styles.sectionHeader}>Recent Activity</Text>}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={48} color="#C7C7CC" />
            <Text style={styles.emptyText}>No matching records found</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Card Header */}
            <View style={styles.cardHeader}>
              <View style={styles.headerLeft}>
                {/* Status Dot */}
                <View
                  style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]}
                />
                {/* Item ID */}
                <Text style={styles.itemId}>ID: {item.itemId}</Text>
              </View>
              
              {/* Date */}
              <View style={styles.dateContainer}>
                <Ionicons name="calendar" size={12} color="#8E8E93" />
                <Text style={styles.dateText}>{item.date}</Text>
              </View>
            </View>
            
            {/* Item Name and Quantity */}
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={1}>{item.item}</Text>
              <Text style={styles.quantity}>Qty: {item.quantity}</Text>
            </View>
            
            {/* Location */}
            <View style={styles.locationContainer}>
              <Ionicons name="location" size={12} color="#8E8E93" style={styles.locationIcon} />
              <Text style={styles.locationText} numberOfLines={2}>
                {item.location}
              </Text>
            </View>
            
            {/* Type */}
            <Text style={styles.typeText}>{item.type}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

// Font family configuration
const fontFamily = {
  regular: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  medium: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  bold: Platform.OS === 'ios' ? 'SF Pro Display' : 'Roboto',
};

const fontConfig = {
  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  searchContainer: {
    flexDirection: "row",
    padding: 16,
    paddingBottom: 8,
    alignItems: "center",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5E5EA",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 36,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
    paddingVertical: 8,
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  filterButton: {
    marginLeft: 12,
    padding: 8,
  },
  filterOptions: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  filterOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    marginRight: 8,
    backgroundColor: "#E5E5EA",
  },
  activeFilter: {
    backgroundColor: "#007AFF",
  },
  filterText: {
    fontSize: 14,
    color: "#8E8E93",
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  activeFilterText: {
    color: "#FFFFFF",
    fontFamily: fontFamily.medium,
    fontWeight: fontConfig.weights.medium,
  },
  sectionHeader: {
    fontSize: 13,
    color: "#8E8E93",
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 8,
    fontFamily: fontFamily.medium,
    fontWeight: fontConfig.weights.medium,
  },
  listContent: {
    paddingVertical: 8,
  },
  separator: {
    height: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#8E8E93",
    marginTop: 16,
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  card: {
    backgroundColor: "#F2F2F7",
    borderRadius: 10,
    marginHorizontal: 16,
    padding: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  itemId: {
    fontSize: 13,
    color: "#8E8E93",
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    fontSize: 12,
    color: "#8E8E93",
    marginLeft: 4,
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  itemInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 15,
    color: "#1C1C1E",
    flex: 1,
    marginRight: 8,
    fontFamily: fontFamily.medium,
    fontWeight: fontConfig.weights.medium,
  },
  quantity: {
    fontSize: 14,
    color: "#8E8E93",
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 6,
  },
  locationIcon: {
    marginRight: 6,
    marginTop: 2,
  },
  locationText: {
    fontSize: 13,
    color: "#1C1C1E",
    flex: 1,
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  typeText: {
    fontSize: 12,
    color: "#007AFF",
    fontFamily: fontFamily.medium,
    fontWeight: fontConfig.weights.medium,
  },
});

export default History;