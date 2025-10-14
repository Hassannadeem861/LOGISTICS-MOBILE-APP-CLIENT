import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Image
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const UserHistory = () => {
  const [isReady, setIsReady] = useState(false);
  const [userData, setUserData] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filterType, setFilterType] = useState("All");

  // Static history data to complement the AsyncStorage data
  const [historyData, setHistoryData] = useState([
    {
      id: "1",
      action: "Profile Update",
      description: "Updated personal information",
      date: "2023-05-15 10:30 AM",
      status: "Completed",
      icon: "person-circle-outline"
    },
    {
      id: "2",
      action: "Password Change",
      description: "Changed account password",
      date: "2023-05-10 02:15 PM",
      status: "Completed",
      icon: "lock-closed-outline"
    },
    {
      id: "3",
      action: "Login",
      description: "Successful login from new device",
      date: "2023-05-08 09:45 AM",
      status: "Success",
      icon: "log-in-outline"
    },
    {
      id: "4",
      action: "Email Verification",
      description: "Verified email address",
      date: "2023-04-28 04:20 PM",
      status: "Completed",
      icon: "mail-outline"
    }
  ]);

  useEffect(() => {
    const getUserData = async () => {
      try {
        const storedData = await AsyncStorage.getItem("user");
        if (storedData) {
          const parsed = JSON.parse(storedData);
          setUserData(parsed);
        }
      } catch (error) {
        console.log("Error restoring user from storage:", error.message);
      } finally {
        setIsReady(true);
      }
    };

    getUserData();
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      Completed: "#34C759",
      Success: "#34C759",
      Pending: "#FF9500",
      Failed: "#FF3B30"
    };
    return colors[status] || "#8E8E93";
  };

  const filteredHistory = historyData.filter(item => {
    const matchesSearch = item.action.toLowerCase().includes(searchText.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchText.toLowerCase());
    const matchesFilter = filterType === "All" || item.status === filterType;
    return matchesSearch && matchesFilter;
  });

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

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
          {["All", "Completed", "Pending", "Failed"].map((type) => (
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
       
      {/* User Profile Header */}
      {userData && (
        <View style={styles.profileHeader}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/1.jpg" }}
              style={styles.profileImage}
            />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userData.name}</Text>
            <Text style={styles.profileEmail}>{userData.email}</Text>
            <Text style={styles.profileRole}>{userData.role}</Text>
          </View>
        </View>
      )}

       {/* History List */}
      <FlatList
        data={filteredHistory}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<Text style={styles.sectionHeader}>Recent Activity</Text>}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="time-outline" size={48} color="#C7C7CC" />
            <Text style={styles.emptyText}>No activity found</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Card Header */}
            <View style={styles.cardHeader}>
              <View style={styles.headerLeft}>
                <Ionicons name={item.icon} size={20} color="#007AFF" style={styles.actionIcon} />
                <Text style={styles.actionText}>{item.action}</Text>
              </View>
              
              {/* Status */}
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                <View
                  style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]}
                />
                <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>
            </View>
            
            {/* Description */}
            <Text style={styles.descriptionText} numberOfLines={2}>{item.description}</Text>
            
            {/* Date */}
            <View style={styles.dateContainer}>
              <Ionicons name="time-outline" size={14} color="#8E8E93" />
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

    </View>
  );
};

const fontFamily = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  profileHeader: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#FFFFFF",
    // borderBottomWidth: StyleSheet.hairlineWidth,
    // borderBottomColor: "#C6C6C8",
  },
  profileImageContainer: {
    marginRight: 16,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileInfo: {
    flex: 1,
    justifyContent: "center",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1C1C1E",
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: "#636366",
    marginBottom: 2,
  },
  profileRole: {
    fontSize: 13,
    color: "#636366",
    backgroundColor: "#E5E5EA",
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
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
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    marginHorizontal: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E5EA",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIcon: {
    marginRight: 8,
  },
  actionText: {
    fontSize: 16,
    color: "#1C1C1E",
    fontFamily: fontFamily.medium,
    fontWeight: fontConfig.weights.medium,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontFamily: fontFamily.medium,
    fontWeight: fontConfig.weights.medium,
  },
  descriptionText: {
    fontSize: 14,
    color: "#636366",
    marginBottom: 12,
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    fontSize: 13,
    color: "#8E8E93",
    marginLeft: 6,
    fontFamily: fontFamily.regular,
    fontWeight: fontConfig.weights.regular,
  },
});

export default UserHistory;