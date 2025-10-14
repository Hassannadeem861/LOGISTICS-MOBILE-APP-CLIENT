// screens/HistoryScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const HistoryScreen = ({ route }) => {
  const { history } = route.params;
  const [searchText, setSearchText] = useState("");
  const [filter, setFilter] = useState("all"); // 'all', 'added', 'updated', 'removed'

  // Filter and group history
  const filteredHistory = history.filter(item => {
    const matchesSearch = item.productName.toLowerCase().includes(searchText.toLowerCase());
    const matchesFilter = filter === "all" || item.action === filter;
    return matchesSearch && matchesFilter;
  });

  // Group by date
  const groupedHistory = filteredHistory.reduce((acc, item) => {
    const date = item.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  const sectionData = Object.keys(groupedHistory).map(date => ({
    title: date,
    data: groupedHistory[date]
  }));

  const renderItem = ({ item }) => (
    <View style={styles.historyItem}>
      <View style={styles.iconContainer}>
        {item.action === "added" && (
          <View style={[styles.iconBackground, { backgroundColor: '#D1FAE5' }]}>
            <Ionicons name="add" size={18} color="#34C759" />
          </View>
        )}
        {item.action === "updated" && (
          <View style={[styles.iconBackground, { backgroundColor: '#E0F2FE' }]}>
            <Ionicons name="pencil" size={18} color="#007AFF" />
          </View>
        )}
        {item.action === "removed" && (
          <View style={[styles.iconBackground, { backgroundColor: '#FEE2E2' }]}>
            <Ionicons name="trash" size={18} color="#FF3B30" />
          </View>
        )}
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.productName} numberOfLines={1}>{item.productName}</Text>
        <View style={styles.actionContainer}>
          <Text style={styles.actionText}>
            {item.action.charAt(0).toUpperCase() + item.action.slice(1)} • Qty: {item.quantity}
          </Text>
          <Text style={styles.timeText}>{item.time || "Today at 12:30 PM"}</Text>
        </View>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

//   Jsx
  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={18} color="#8E8E93" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search history..."
            placeholderTextColor="#8E8E93"
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />
        </View>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, filter === "all" && styles.activeFilter]}
          onPress={() => setFilter("all")}
        >
          <Text style={[styles.filterText, filter === "all" && styles.activeFilterText]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === "added" && styles.activeFilter]}
          onPress={() => setFilter("added")}
        >
          <Text style={[styles.filterText, filter === "added" && styles.activeFilterText]}>Added</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === "updated" && styles.activeFilter]}
          onPress={() => setFilter("updated")}
        >
          <Text style={[styles.filterText, filter === "updated" && styles.activeFilterText]}>Updated</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === "removed" && styles.activeFilter]}
          onPress={() => setFilter("removed")}
        >
          <Text style={[styles.filterText, filter === "removed" && styles.activeFilterText]}>Removed</Text>
        </TouchableOpacity>
      </View>

      {filteredHistory.length > 0 ? (
        <SectionList
          sections={sectionData}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="time-outline" size={48} color="#C6C6C8" />
          <Text style={styles.emptyTitle}>No matching history</Text>
          <Text style={styles.emptySubtitle}>Try changing your search or filter</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  searchInputContainer: {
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
    height: 36,
    fontFamily: "System",
    fontSize: 16,
    color: "#000000",
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: "#007AFF",
  },
  filterText: {
    fontFamily: "System",
    fontWeight: "500",
    fontSize: 14,
    color: "#8E8E93",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  listContainer: {
    paddingBottom: 20,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#F2F2F7",
  },
  sectionHeaderText: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 15,
    color: "#8E8E93",
    textTransform: "uppercase",
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  iconContainer: {
    marginRight: 16,
  },
  iconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  detailsContainer: {
    flex: 1,
  },
  productName: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 17,
    color: "#000000",
    marginBottom: 4,
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionText: {
    fontFamily: "System",
    fontSize: 15,
    color: "#8E8E93",
  },
  timeText: {
    fontFamily: "System",
    fontSize: 15,
    color: "#8E8E93",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 48,
  },
  emptyTitle: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 20,
    color: "#000000",
    marginTop: 16,
  },
  emptySubtitle: {
    fontFamily: "System",
    fontSize: 16,
    color: "#8E8E93",
    marginTop: 4,
    textAlign: "center",
    paddingHorizontal: 40,
  },
});

export default HistoryScreen;