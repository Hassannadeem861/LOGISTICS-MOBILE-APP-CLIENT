import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  FlatList,
  Image,
  StyleSheet,
  SafeAreaView,
} from "react-native";

const User = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch real users from Random User API
      const response = await fetch("https://randomuser.me/api/?results=6");
      const data = await response.json();

      const formattedUsers = data.results.map((user, index) => ({
        id: index + 1,
        username: `${user.name.first} ${user.name.last}`,
        email: user.email,
        role: "wereHouseAgent",
        picture: user.picture.medium,
      }));

      setUsers(formattedUsers);
      setFilteredUsers(formattedUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      // Fallback to mock data if API fails
      const mockUsers = [
        {
          id: 1,
          username: "hassan",
          email: "hassan@gmail.com",
          role: "wereHouseAgent",
          picture: "https://randomuser.me/api/portraits/men/1.jpg",
        },
        {
          id: 2,
          username: "sabih bhai",
          email: "sabih@gmail.com",
          role: "wereHouseAgent",
          picture: "https://randomuser.me/api/portraits/men/2.jpg",
        },
        {
          id: 3,
          username: "mutayyab bhai",
          email: "mutayyab@gmail.com",
          role: "wereHouseAgent",
          picture: "https://randomuser.me/api/portraits/men/3.jpg",
        },
        {
          id: 4,
          username: "ahmed bhai",
          email: "ahmed@gmail.com",
          role: "wereHouseAgent",
          picture: "https://randomuser.me/api/portraits/men/4.jpg",
        },
        {
          id: 5,
          username: "asher",
          email: "asher@gmail.com",
          role: "wereHouseAgent",
          picture: "https://randomuser.me/api/portraits/men/5.jpg",
        },
        {
          id: 6,
          username: "usman",
          email: "usman@gmail.com",
          role: "wereHouseAgent",
          picture: "https://randomuser.me/api/portraits/men/6.jpg",
        },
      ];
      setUsers(mockUsers);
      setFilteredUsers(mockUsers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = () => {
    if (searchText.trim() === "") {
      setFilteredUsers(users);
    } else {
      const results = users.filter((user) =>
        user.username.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredUsers(results);
    }
  };

  const renderUserItem = ({ item }) => (
    <View style={styles.userCard}>
      <TouchableOpacity onPress={() => navigation.navigate("user-history")}>
        {/* <Image source={{ uri: item.picture }} style={styles.avatar} /> */}
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.username}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
          <Text style={styles.userRole}>{item.role}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search users..."
          placeholderTextColor="#8E8E93"
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : (
        <FlatList
          data={filteredUsers}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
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
    height: 40,
    backgroundColor: "#E5E5EA",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontFamily: "System",
    fontSize: 16,
    color: "#000000",
  },
  searchButton: {
    marginLeft: 10,
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: "#5063BF",
    borderRadius: 10,
  },
  searchButtonText: {
    color: "#FFFFFF",
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 16,
  },
  listContainer: {
    padding: 15,
  },
  userCard: {
    flexDirection: "row",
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
  // avatar: {
  //   width: 50,
  //   height: 50,
  //   borderRadius: 25,
  //   marginRight: 15,
  // },
  userInfo: {
    flex: 1,
    justifyContent: "center",
  },
  userName: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 17,
    color: "#000000",
    marginBottom: 2,
  },
  userEmail: {
    fontFamily: "System",
    fontSize: 15,
    color: "#8E8E93",
    marginBottom: 2,
  },
  userRole: {
    fontFamily: "System",
    fontSize: 13,
    color: "#34C759",
    fontWeight: "500",
  },
});

export default User;
