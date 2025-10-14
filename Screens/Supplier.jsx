import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

// Static data
const initialSuppliers = [
  {
    id: "1",
    name: "Supplier A",
    marka: "Marka 1",
    address: "123 Street, City",
  },
  {
    id: "2",
    name: "Supplier B",
    marka: "Marka 2",
    address: "456 Avenue, City",
  },
];

const Supplier = () => {
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [name, setName] = useState("");
  const [marka, setMarka] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const handleSubmit = () => {
    if (!name.trim() || !marka.trim() || !address.trim()) {
      alert("Please fill all fields");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (editingId) {
        setSuppliers((prev) =>
          prev.map((s) =>
            s.id === editingId ? { ...s, name, marka, address } : s
          )
        );
      } else {
        const newSupplier = {
          id: Date.now().toString(),
          name,
          marka,
          address,
        };
        setSuppliers((prev) => [...prev, newSupplier]);
      }

      resetForm();
      setIsModalVisible(false);
      setIsLoading(false);
    }, 500);
  };

  const resetForm = () => {
    setName("");
    setMarka("");
    setAddress("");
    setEditingId(null);
  };

  const handleEdit = (supplier) => {
    setName(supplier.name);
    setMarka(supplier.marka);
    setAddress(supplier.address);
    setEditingId(supplier.id);
    setIsModalVisible(true);
  };

  const handleDelete = (id) => setDeleteId(id);

  const confirmDelete = () => {
    setSuppliers((prev) => prev.filter((s) => s.id !== deleteId));
    setDeleteId(null);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemContent}>
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemAddress}>{item.marka}</Text>
          <Text style={styles.itemAddress}>{item.address}</Text>
        </View>
        <View style={styles.itemActions}>
          <TouchableOpacity
            onPress={() => handleEdit(item)}
            style={styles.actionButton}
          >
            <Ionicons name="pencil" size={20} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDelete(item.id)}
            style={styles.actionButton}
          >
            <Ionicons name="trash" size={20} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* <View style={styles.headerContainer}>
          <Text style={styles.header}>Suppliers</Text>
          <View style={styles.headerDivider} />
        </View> */}

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            resetForm();
            setIsModalVisible(true);
          }}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#5063BF", "#5063BF"]}
            style={styles.addButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="add" size={22} color="white" />
            <Text style={styles.addButtonText}>New Supplier</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.listWrapper}>
          <FlatList
            data={suppliers}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons name="people-outline" size={52} color="#D1D1D6" />
                <Text style={styles.emptyText}>No suppliers added</Text>
                <Text style={styles.emptySubtext}>
                  Tap + to add a new supplier
                </Text>
              </View>
            }
          />
        </View>

        {/* Modal for Add/Edit */}
        <Modal
          animationType="slide"
          transparent={false}
          visible={isModalVisible}
          onRequestClose={() => {
            setIsModalVisible(false);
            resetForm();
          }}
        >
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => {
                  setIsModalVisible(false);
                  resetForm();
                }}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseText}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>
                {editingId ? "Edit Supplier" : "New Supplier"}
              </Text>
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={isLoading}
                style={styles.modalSaveButton}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" size="large" />
                ) : (
                  <Text style={styles.modalSaveText}>Done</Text>
                )}
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>SUPPLIER NAME</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. ABC Traders"
                  value={name}
                  onChangeText={setName}
                  autoFocus
                  placeholderTextColor="#C7C7CC"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>SUPPLIER MARKA</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Marka123"
                  value={marka}
                  onChangeText={setMarka}
                  placeholderTextColor="#C7C7CC"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>SUPPLIER ADDRESS</Text>
                <TextInput
                  style={[styles.input, styles.multilineInput]}
                  placeholder="e.g. Full address with city and postal code"
                  value={address}
                  onChangeText={setAddress}
                  multiline
                  numberOfLines={3}
                  placeholderTextColor="#C7C7CC"
                />
              </View>
            </ScrollView>
          </SafeAreaView>
        </Modal>

        {/* Delete Confirmation */}
        <Modal
          animationType="fade"
          transparent
          visible={!!deleteId}
          onRequestClose={() => setDeleteId(null)}
        >
          <View style={styles.deleteModalContainer}>
            <View style={styles.deleteModalContent}>
              <Text style={styles.deleteModalTitle}>Delete Supplier?</Text>
              <Text style={styles.deleteModalText}>
                This supplier will be permanently removed.
              </Text>
              <View style={styles.deleteModalButtons}>
                <TouchableOpacity
                  style={[styles.deleteModalButton, styles.cancelButton]}
                  onPress={() => setDeleteId(null)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.deleteModalButton, styles.deleteButton]}
                  onPress={confirmDelete}
                  activeOpacity={0.7}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F8FA",
  },
  container: {
    flexGrow: 1,
    paddingBottom: 40,
    backgroundColor: "#FFFFFF",
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 16,
    backgroundColor: "#F8F8FA",
  },
  header: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1C1C1E",
    letterSpacing: -0.5,
  },
  headerDivider: {
    height: 1,
    backgroundColor: "#E5E5EA",
    marginTop: 16,
  },
  addButton: {
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 24,
    borderRadius: 25,
    height: 50,
    overflow: "hidden",
    shadowColor: "#0071E3",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonGradient: {
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "System",
    marginLeft: 8,
  },
  listWrapper: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    overflow: "hidden",
    marginHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  itemContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  itemContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1C1C1E",
    marginBottom: 4,
  },
  itemAddress: {
    fontSize: 15,
    color: "#636366",
    lineHeight: 20,
  },
  itemActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    marginLeft: 20,
    padding: 8,
  },
  separator: {
    height: 1,
    backgroundColor: "#F2F2F7",
    marginLeft: 20,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: "#8E8E93",
    marginTop: 16,
    fontWeight: "500",
  },
  emptySubtext: {
    fontSize: 15,
    color: "#AEAEB2",
    marginTop: 6,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: "#F8F8FA",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#D1D1D6",
    backgroundColor: "#FFFFFF",
  },
  modalCloseButton: {
    paddingRight: 16,
  },
  modalCloseText: {
    fontSize: 17,
    color: "#007AFF",
    fontWeight: "400",
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1C1C1E",
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    zIndex: -1,
  },
  modalSaveButton: {
    paddingLeft: 16,
  },
  modalSaveText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#007AFF",
  },
  modalContent: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FFFFFF",
  },
  inputGroup: {
    marginBottom: 28,
  },
  inputLabel: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 8,
    fontWeight: "400",
    letterSpacing: 0.2,
  },
  input: {
    fontSize: 17,
    padding: 14,
    backgroundColor: "#F2F2F7",
    borderRadius: 10,
    color: "#1C1C1E",
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: "top",
    paddingTop: 14,
  },
  // Delete Modal
  deleteModalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  deleteModalContent: {
    width: "80%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    overflow: "hidden",
  },
  deleteModalTitle: {
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 4,
    paddingHorizontal: 16,
    color: "#1C1C1E",
  },
  deleteModalText: {
    fontSize: 13,
    color: "#8E8E93",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 16,
    lineHeight: 18,
  },
  deleteModalButtons: {
    flexDirection: "row",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#D1D1D6",
  },
  deleteModalButton: {
    flex: 1,
    padding: 16,
    alignItems: "center",
  },
  cancelButton: {
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#D1D1D6",
  },
  cancelButtonText: {
    fontSize: 17,
    color: "#007AFF",
    fontWeight: "600",
  },
  deleteButtonText: {
    fontSize: 17,
    color: "#FF3B30",
    fontWeight: "600",
  },
});

export default Supplier;
