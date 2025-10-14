// screens/InventoryScreen.js

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Modal,
  Alert,
  Keyboard,
  Dimensions,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const InventoryScreen = ({ navigation }) => {
 
  const [inventory, setInventory] = useState([
    {
      id: "1",
      name: 'MacBook Pro 16"',
      quantity: 12,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Main Warehouse",
      date: "2023-06-15",
      status: "In Stock",
    },
    {
      id: "2",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "3",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "4",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "5",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "6",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "7",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "8",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "9",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
    {
      id: "10",
      name: "iPhone 14 Pro",
      quantity: 24,
      brand: "Apple",
      supplier: "Apple Inc.",
      warehouse: "Retail Store",
      date: "2023-06-10",
      status: "Low Stock",
    },
  ]);

  const [history, setHistory] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [newItem, setNewItem] = useState({
    name: "",
    quantity: "",
    brand: "",
    supplier: "",
    warehouse: "",
    date: new Date().toISOString().split("T")[0],
    status: "In Stock",
  });

  const filteredInventory = inventory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchText.toLowerCase()) ||
      item.warehouse.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleSearch = () => {
    Keyboard.dismiss();
  };

  const handleAddItem = () => {
    const id = Date.now().toString();
    const item = { ...newItem, id };
    setInventory([...inventory, item]);
    setHistory([
      ...history,
      {
        id: Date.now().toString(),
        productName: item.name,
        action: "added",
        quantity: item.quantity,
        date: item.date,
      },
    ]);
    setNewItem({
      name: "",
      quantity: "",
      brand: "",
      supplier: "",
      warehouse: "",
      date: new Date().toISOString().split("T")[0],
      status: "In Stock",
    });
    setIsModalVisible(false);
  };

  const handleUpdateItem = () => {
    const updatedInventory = inventory.map((item) =>
      item.id === editingItem.id ? editingItem : item
    );
    setInventory(updatedInventory);
    setHistory([
      ...history,
      {
        id: Date.now().toString(),
        productName: editingItem.name,
        action: "updated",
        quantity: editingItem.quantity,
        date: new Date().toISOString().split("T")[0],
      },
    ]);
    setEditingItem(null);
    setIsModalVisible(false);
  };

  const handleDeleteItem = (id) => {
    const itemToDelete = inventory.find((item) => item.id === id);
    Alert.alert(
      "Delete Item",
      "This item will be permanently removed.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setInventory(inventory.filter((item) => item.id !== id));
            setHistory([
              ...history,
              {
                id: Date.now().toString(),
                productName: itemToDelete.name,
                action: "removed",
                quantity: itemToDelete.quantity,
                date: new Date().toISOString().split("T")[0],
              },
            ]);
          },
        },
      ],
      { cancelable: false }
    );
  };

  const handleEditPress = (item) => {
    setEditingItem(item);
    setIsModalVisible(true);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.itemCard}
      onPress={() => handleEditPress(item)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.itemName} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.quantityContainer}>
          <Text style={styles.itemQuantity}>{item.quantity}</Text>
        </View>
      </View>
      <View style={styles.itemDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="business-outline" size={16} color="#8E8E93" />
          <Text style={styles.itemDetail} numberOfLines={1}>
            {item.brand}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="cube-outline" size={16} color="#8E8E93" />
          <Text style={styles.itemDetail} numberOfLines={1}>
            {item.warehouse}
          </Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <Text
          style={[
            styles.itemStatus,
            item.status === "Low Stock"
              ? styles.lowStock
              : item.status === "Out of Stock"
              ? styles.outOfStock
              : styles.inStock,
          ]}
        >
          {item.status}
        </Text>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteItem(item.id)}
        >
          <Ionicons name="trash-outline" size={18} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons
            name="search"
            size={18}
            color="#8E8E93"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search inventory..."
            placeholderTextColor="#8E8E93"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredInventory}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="cube-outline" size={48} color="#C6C6C8" />
            <Text style={styles.emptyText}>No inventory items found</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => navigation.navigate("inventory-history", { history })}
        >
          <Ionicons name="time-outline" size={20} color="#007AFF" />
          <Text style={styles.historyButtonText}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            setEditingItem(null);
            setIsModalVisible(true);
          }}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <Modal
        animationType="slide"
        transparent={false}
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingItem ? "Edit Item" : "Add New Item"}
            </Text>
            <TouchableOpacity 
              onPress={() => setIsModalVisible(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={24} color="#007AFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.inputLabel}>Product Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter product name"
              value={editingItem ? editingItem.name : newItem.name}
              onChangeText={(text) =>
                editingItem
                  ? setEditingItem({ ...editingItem, name: text })
                  : setNewItem({ ...newItem, name: text })
              }
            />

            <Text style={styles.inputLabel}>Quantity</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter quantity"
              keyboardType="numeric"
              value={
                editingItem
                  ? editingItem.quantity.toString()
                  : newItem.quantity.toString()
              }
              onChangeText={(text) =>
                editingItem
                  ? setEditingItem({ ...editingItem, quantity: text })
                  : setNewItem({ ...newItem, quantity: text })
              }
            />

            <Text style={styles.inputLabel}>Brand/Type</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter brand or type"
              value={editingItem ? editingItem.brand : newItem.brand}
              onChangeText={(text) =>
                editingItem
                  ? setEditingItem({ ...editingItem, brand: text })
                  : setNewItem({ ...newItem, brand: text })
              }
            />

            <Text style={styles.inputLabel}>Supplier</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter supplier"
              value={editingItem ? editingItem.supplier : newItem.supplier}
              onChangeText={(text) =>
                editingItem
                  ? setEditingItem({ ...editingItem, supplier: text })
                  : setNewItem({ ...newItem, supplier: text })
              }
            />

            <Text style={styles.inputLabel}>Warehouse</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter warehouse location"
              value={editingItem ? editingItem.warehouse : newItem.warehouse}
              onChangeText={(text) =>
                editingItem
                  ? setEditingItem({ ...editingItem, warehouse: text })
                  : setNewItem({ ...newItem, warehouse: text })
              }
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={editingItem ? handleUpdateItem : handleAddItem}
            >
              <Text style={styles.saveButtonText}>
                {editingItem ? "Save Changes" : "Add Item"}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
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
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5E5EA",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 36,
    marginRight: 8,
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
  searchButton: {
    backgroundColor: "#5063BF",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    height: 36,
    justifyContent: "center",
  },
  searchButtonText: {
    fontFamily: "System",
    fontWeight: "500",
    fontSize: 16,
    color: "#FFFFFF",
  },
  listContainer: {
    padding: 8,
    paddingBottom: 80,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 8,
  },
  itemCard: {
    width: width / 2 - 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    flex: 1,
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 16,
    color: "#000000",
    marginRight: 8,
  },
  quantityContainer: {
    backgroundColor: "#F2F2F7",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 30,
    alignItems: "center",
  },
  itemQuantity: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 14,
    color: "#007AFF",
  },
  itemDetails: {
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  itemDetail: {
    flex: 1,
    fontFamily: "System",
    fontSize: 13,
    color: "#8E8E93",
    marginLeft: 4,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemStatus: {
    fontFamily: "System",
    fontWeight: "500",
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: "hidden",
  },
  inStock: {
    backgroundColor: "#D1FAE5",
    color: "#065F46",
  },
  lowStock: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
  },
  outOfStock: {
    backgroundColor: "#FEE2E2",
    color: "#991B1B",
  },
  deleteButton: {
    padding: 4,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E5E5EA",
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#5063BF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  historyButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  historyButtonText: {
    fontFamily: "System",
    fontWeight: "500",
    fontSize: 16,
    color: "#007AFF",
    marginLeft: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 48,
  },
  emptyText: {
    fontFamily: "System",
    fontSize: 17,
    color: "#8E8E93",
    marginTop: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  modalTitle: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 20,
    color: "#000000",
  },
  closeButton: {
    padding: 4,
  },
  formContainer: {
    padding: 16,
  },
  inputLabel: {
    fontFamily: "System",
    fontWeight: "500",
    fontSize: 15,
    color: "#000000",
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F2F2F7",
    borderRadius: 10,
    padding: 12,
    fontFamily: "System",
    fontSize: 16,
    color: "#000000",
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: "#5063BF",
    borderRadius: 10,
    padding: 16,
    marginTop: 16,
    alignItems: "center",
  },
  saveButtonText: {
    fontFamily: "System",
    fontWeight: "600",
    fontSize: 17,
    color: "#FFFFFF",
  },
});

//EXPORT INVENTRORY SCREEN
export default InventoryScreen;