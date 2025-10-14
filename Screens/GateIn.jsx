import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  ActivityIndicator,
  Alert,
  StyleSheet,
  SafeAreaView,
  pickImage,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";
import globalFontStyle from "../Utils/globalFontStyles.js";
import dummyHistoryData from "../Utils/dummyHistoryData.js";
import { dummyTrackingMap } from "../Utils/dummyTrackingMap"; // ✅ Correct
import createTrackingEntry from "../Utils/dummyTrackingData.js";

const GateInScreen = () => {
  const [containerId, setContainerId] = useState("");
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [deliverTab, setDeliverTab] = useState("pickup"); // default pickup

  // Pickup fields
  const [pickupName, setPickupName] = useState("");
  const [pickupPhone, setPickupPhone] = useState("");
  const [pickupImage, setPickupImage] = useState(null);
  const [trackingMap, setTrackingMap] = useState({});

  // Bykea fields
  const [riderName, setRiderName] = useState("");
  const [riderPhone, setRiderPhone] = useState("");
  const [riderImage, setRiderImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);

  // ✅ Dummy static locations
  const getLocation = [
    { id: "loc1", name: "Warehouse A" },
    { id: "loc2", name: "Warehouse B" },
    { id: "loc3", name: "Main Storage" },
  ];

  // ✅ Dummy static items (used after Search)
  const dummyItems = [
    {
      id: "item1",
      name: "Item Alpha",
      quantity: 5,
      image: "https://images.unsplash.com/photo-1603739903239-8b6e64c3b185",
    },
    {
      id: "item2",
      name: "Item Beta",
      quantity: 3,
      image: "https://images.unsplash.com/photo-1603739903239-8b6e64c3b185",
    },
    {
      id: "item3",
      name: "Item Gamma",
      quantity: 8,
      image: "https://images.unsplash.com/photo-1603739903239-8b6e64c3b185",
    },
  ];

  const fetchItems = () => {
    setLoading(true);
    setTimeout(() => {
      setItems(dummyItems);
      setLoading(false);
    }, 1000);
  };

  const toggleItemSelection = (item) => {
    setSelectedItems((prev) => {
      const isSelected = prev.some((selected) => selected.id === item.id);
      return isSelected
        ? prev.filter((selected) => selected.id !== item.id)
        : [...prev, item];
    });
  };

  const selectAllItems = () => {
    setSelectedItems(selectedItems.length === items.length ? [] : [...items]);
  };

  const handlePartialGetOut = (item) => {
    setSelectedItem(item);
    setQuantity(item.quantity);
    setModalType("partial");
    setIsModalVisible(true);
  };

  const handleDeliver = (item) => {
    // console.log("handleDeliver item: ", item);

    setSelectedItem(item); // item ki info store karo
    setQuantity(item.quantity);
    setDeliverTab("pickup"); // default tab pickup
    setModalType("deliver");
    setIsModalVisible(true);
  };

  const adjustQuantity = (amount) => {
    const newQuantity = quantity + amount;
    if (newQuantity >= 1 && newQuantity <= (selectedItem?.quantity || 10)) {
      setQuantity(newQuantity);
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsModalVisible(false);
      Alert.alert(
        "Success",
        `Removed ${quantity} of ${selectedItem.name} from inventory!`,
        [{ text: "OK" }]
      );
    }, 1000);
  };

  const handleApproveSelected = () => {
    if (!selectedLocation) {
      Alert.alert("Error", "Please select a location first");
      return;
    }

    if (selectedItems.length === 0) {
      Alert.alert("Error", "Please select at least one item");
      return;
    }

    for (let i = 0; i < selectedItems.length; i++) {
      console.log("selectedItems:", selectedItems[i]);

      const item = selectedItems[i];

      if (!item?.id || !item?.name) {
        Alert.alert("Error", "Invalid item");
        return;
      }

      const trackingEntry = createTrackingEntry({
        type: "Gate In",
        status: modalType === "partial" ? "Partial" : "Received", // ✅ Correct
        item: item.name,
        itemId: item.id,
        quantity: item.quantity,
        location: selectedLocation,
        mode: null,
        person: null,
        contact: null,
      });

      dummyHistoryData.push(trackingEntry); // ✅ Save to history

      setTrackingMap((prev) => {
        const existing = prev[item.id] || [];
        return {
          ...prev,
          [item.id]: [...existing, trackingEntry],
        };
      });

      // // ✅ Save to tracking map
      // if (!dummyTrackingMap[item.id]) dummyTrackingMap[item.id] = [];
      // dummyTrackingMap[item.id].push(trackingEntry);
    }

    Alert.alert("Success", "Approved & Tracking Saved");
    setSelectedItems([]);
  };

  const handleDeliverSubmit = () => {
    if (!selectedLocation) {
      Alert.alert("Error", "Please select location");
      return;
    }

    if (!selectedItem?.id || !selectedItem?.name) {
      Alert.alert("Error", "Selected item is missing. Try again.");
      return;
    }

    if (quantity <= 0) {
      Alert.alert("Error", "Invalid quantity");
      return;
    }

    const trackingEntry = createTrackingEntry({
      type: "Gate In",
      status: "Received",
      item: selectedItem.name,
      itemId: selectedItem.id,
      quantity: quantity,
      location: selectedLocation,
      mode: deliverTab, // pickup or bykea
      person: deliverTab === "pickup" ? pickupName : riderName,
      contact: deliverTab === "pickup" ? pickupPhone : riderPhone,
    });

    dummyHistoryData.push(trackingEntry); // ✅ Save to history

    setTrackingMap((prev) => {
      const existing = prev[selectedItem.id] || [];
      return {
        ...prev,
        [selectedItem.id]: [...existing, trackingEntry],
      };
    });

    setIsModalVisible(false);

    setPickupName("");
    setPickupPhone("");
    setRiderName("");
    setRiderPhone("");
    setQuantity(0);
    setSelectedItem(null);

    Alert.alert("Success", "Deliver Info & Tracking Saved");
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/151/151773.png",
            }}
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Enter Container ID..."
            placeholderTextColor="#8e8e93"
            value={containerId}
            onChangeText={setContainerId}
            style={styles.searchInput}
          />
        </View>
        <TouchableOpacity
          style={styles.searchButton}
          onPress={fetchItems}
          disabled={!containerId || loading}
        >
          <Text style={globalFontStyle.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {items.length > 0 && (
        <View style={styles.dropdownContainer}>
          <Text style={styles.dropdownLabel}>Select Location:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedLocation}
              onValueChange={(itemValue) => setSelectedLocation(itemValue)}
              style={styles.picker}
              dropdownIconColor="#0071e3"
            >
              <Picker.Item label="Select a location" value={null} />
              {getLocation.map((location) => (
                <Picker.Item
                  key={location.id}
                  label={location.name}
                  value={location.id}
                />
              ))}
            </Picker>
          </View>
        </View>
      )}

      {selectedItems.length > 0 && (
        <View style={styles.selectionControls}>
          <TouchableOpacity onPress={selectAllItems}>
            <Text style={styles.selectAllText}>
              {selectedItems.length === items.length
                ? "Deselect All"
                : "Select All"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleApproveSelected}
            style={styles.approveButton}
          >
            <Text style={globalFontStyle.searchButtonText}>Approve</Text>
          </TouchableOpacity>

          {/* DELIVER BTN */}
          <TouchableOpacity
            onPress={handleDeliver}
            style={styles.deliverButton}
          >
            <Text style={globalFontStyle.searchButtonText}>Deliver</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      <ScrollView contentContainerStyle={styles.resultsContainer}>
        {!loading &&
          (items.length > 0 ? (
            items.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.itemContainer,
                  selectedItems.some((selected) => selected.id === item.id) &&
                    styles.selectedItemContainer,
                ]}
              >
                <TouchableOpacity
                  style={styles.itemCard}
                  onPress={() => toggleItemSelection(item)}
                >
                  <View style={styles.itemContent}>
                    <Image
                      source={{ uri: item.image }}
                      style={styles.itemImage}
                    />
                    <View style={styles.itemDetails}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={globalFontStyle.inputLabel}>
                        ID: {item.id}
                      </Text>
                      <View style={styles.itemMeta}>
                        <Text style={globalFontStyle.inputLabel}>
                          Quantity: {item.quantity}
                        </Text>
                        {/* PARTIAL GATE OUT */}
                        <TouchableOpacity
                          style={styles.partialGetinButton}
                          onPress={() => handlePartialGetOut(item)}
                        >
                          <Text style={globalFontStyle.partialGetinButton}>
                            PARTIAL GATE OUT
                          </Text>
                        </TouchableOpacity>
                        {/* PARTIAL GATE OUT */}
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <View style={styles.noResultsContainer}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/512/4076/4076406.png",
                }}
                style={styles.noResultsIcon}
              />
              <Text style={styles.noResultsTitle}>Container not found</Text>
              <Text style={styles.noResultsSubtitle}>
                Try a different container ID
              </Text>
            </View>
          ))}
      </ScrollView>

      {/* handlePartialGetOut */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={isModalVisible}
        onRequestClose={() => {
          setIsModalVisible(false);
          // resetForm();
        }}
      >
        <SafeAreaView style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => {
                setIsModalVisible(false);
                // resetForm();
              }}
              style={styles.modalCloseButton}
            >
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>
              {modalType === "partial" ? "Partial Gate Out" : "Deliver"}
            </Text>

            <TouchableOpacity
              onPress={
                modalType === "partial" ? handleSubmit : handleDeliverSubmit
              }
              disabled={loading}
              style={styles.modalSaveButton}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.modalSaveText}>Done</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.modalContent}>
            {modalType === "partial" ? (
              <>
                <Image
                  source={{ uri: selectedItem?.image }}
                  style={styles.modalImage}
                />
                <Text style={styles.modalItemName}>{selectedItem?.name}</Text>
                <Text style={styles.modalItemId}>ID: {selectedItem?.id}</Text>

                {/* Quantity Control */}
                <View style={styles.quantityContainer}>
                  <Text style={styles.quantityLabel}>Quantity:</Text>
                  <View style={styles.quantityControls}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => adjustQuantity(-1)}
                    >
                      <Text style={styles.quantityButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityValue}>{quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => adjustQuantity(1)}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* ✅ Submit Button */}
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleSubmit}
                >
                  <Text style={styles.submitBtnText}>Submit Gate Out</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                {/* Tabs */}
                <View style={styles.tabWrapper}>
                  {["pickup", "bykea"].map((t) => (
                    <TouchableOpacity
                      key={t}
                      style={[
                        styles.tabBtn,
                        deliverTab === t && styles.tabBtnActive,
                      ]}
                      onPress={() => setDeliverTab(t)}
                    >
                      <Text
                        style={[
                          styles.tabText,
                          deliverTab === t && styles.tabTextActive,
                        ]}
                      >
                        {t === "pickup" ? "Pickup" : "Bykea"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Pickup Fields */}
                {deliverTab === "pickup" && (
                  <>
                    <View style={styles.inputGroup}>
                      <Text style={styles.inputLabel}>NAME</Text>
                      <TextInput
                        style={styles.input}
                        value={pickupName}
                        onChangeText={setPickupName}
                        placeholder="e.g. Ali Raza"
                        placeholderTextColor="#C7C7CC"
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={styles.inputLabel}>PHONE</Text>
                      <TextInput
                        style={styles.input}
                        value={pickupPhone}
                        onChangeText={setPickupPhone}
                        keyboardType="phone-pad"
                        placeholder="03xx-xxxxxxx"
                        placeholderTextColor="#C7C7CC"
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.photoBox}
                      // onPress={handleTakePhoto}
                    >
                      <Ionicons
                        name="camera-outline"
                        size={32}
                        color="#7f8c8d"
                      />
                      <Text style={styles.photoText}>Take photo</Text>
                    </TouchableOpacity>

                    {/* ✅ Submit Button for Pickup */}
                    <TouchableOpacity
                      style={styles.submitBtn}
                      // onPress={handlePickupSubmit}
                    >
                      <Text style={styles.submitBtnText}>
                        Submit Pickup Info
                      </Text>
                    </TouchableOpacity>
                  </>
                )}

                {/* Bykea Fields */}
                {deliverTab === "bykea" && (
                  <>
                    <View style={styles.inputGroup}>
                      <Text style={styles.inputLabel}>RIDER NAME</Text>
                      <TextInput
                        style={styles.input}
                        value={riderName}
                        onChangeText={setRiderName}
                        placeholder="Full name"
                        placeholderTextColor="#C7C7CC"
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={styles.inputLabel}>RIDER PHONE</Text>
                      <TextInput
                        style={styles.input}
                        value={riderPhone}
                        onChangeText={setRiderPhone}
                        keyboardType="phone-pad"
                        placeholder="03xx-xxxxxxx"
                        placeholderTextColor="#C7C7CC"
                      />
                    </View>
                    <TouchableOpacity
                      style={styles.photoBox}
                      // onPress={handleTakePhoto}
                    >
                      <Ionicons
                        name="camera-outline"
                        size={32}
                        color="#7f8c8d"
                      />
                      <Text style={styles.photoText}>Take photo</Text>
                    </TouchableOpacity>

                    {/* ✅ Submit Button for Pickup */}
                    <TouchableOpacity
                      style={styles.submitBtn}
                      // onPress={handlePickupSubmit}
                    >
                      <Text style={styles.submitBtnText}>
                        Submit Pickup Info
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              </>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default GateInScreen;

const styles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  resultsContainer: {
    padding: 16,
  },
  noResultsContainer: {
    alignItems: "center",
    padding: 40,
  },

  // Search Section Styles
  searchContainer: {
    flexDirection: "row",
    padding: 10,
    margin: 10,
    marginBottom: 8,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e5e5ea",
    borderRadius: 5,
    paddingHorizontal: 12,
    height: 40,
  },
  searchIcon: {
    width: 18,
    height: 18,
    tintColor: "#636366",
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 17,
    color: "#000",
  },
  searchButton: {
    width: 100,
    height: 40,
    borderRadius: 5,
    backgroundColor: "#5063BF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "System",
  },

  // Location Dropdown Styles
  dropdownContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  dropdownLabel: {
    fontSize: 16,
    color: "#1c1c1e",
    marginBottom: 8,
    fontWeight: "500",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#d1d1d6",
    // borderRadius: 10,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  picker: {
    height: 50,
    width: "100%",
    color: "#1c1c1e",
  },

  // Selection Controls (Gmail style)
  selectionControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#e5e5ea",
    borderBottomWidth: 0.5,
    borderBottomColor: "#d1d1d6",
  },
  selectAllText: {
    color: "#0071e3",
    fontSize: 16,
    fontWeight: "500",
  },
  approveButton: {
    backgroundColor: "#5063BF",
    borderRadius: 3,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginLeft: 90,
  },

  deliverButton: {
    backgroundColor: "#007AFF",
    borderRadius: 3,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginLeft: 10,
  },

  approveButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },

  // Item Styles
  itemContainer: {
    marginBottom: 10,
    // borderRadius: 12,
    overflow: "hidden",
  },
  selectedItemContainer: {
    backgroundColor: "#e8f4ff",
    borderColor: "#0071e3",
    borderWidth: 1,
  },
  itemCard: {
    backgroundColor: "#fff",
    padding: 13,
    borderWidth: 0.5,
    borderColor: "#5063BF",
    borderRadius: 5,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1c1c1e",
    marginBottom: 4,
  },
  itemId: {
    fontSize: 15,
    color: "#636366",
    marginBottom: 8,
  },
  itemMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemQuantity: {
    fontSize: 15,
    color: "#636366",
  },
  partialGetinButton: {
    backgroundColor: "#5063BF",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 3,
  },
  partialGetinButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    backgroundColor: "#f5f5f7",
    borderRadius: 12,
    margin: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1c1c1e",
    marginBottom: 16,
    textAlign: "center",
  },
  modalImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: "#e5e5ea",
  },
  modalItemName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1c1c1e",
    textAlign: "center",
    marginBottom: 4,
  },
  modalItemId: {
    fontSize: 16,
    color: "#636366",
    textAlign: "center",
    marginBottom: 20,
  },
  modalLoading: {
    padding: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  modalLoadingText: {
    marginTop: 16,
    fontSize: 17,
    color: "#8e8e93",
  },

  // Quantity Control Styles
  quantityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  quantityLabel: {
    fontSize: 17,
    color: "#1c1c1e",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e5e5ea",
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1c1c1e",
  },
  quantityValue: {
    fontSize: 22,
    fontWeight: "500",
    marginHorizontal: 20,
    minWidth: 30,
    textAlign: "center",
  },

  // Modal Button Styles
  modalButtons: {
    flexDirection: "row",
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#e5e5ea",
    borderRadius: 12,
    padding: 14,
    marginRight: 8,
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 17,
    fontWeight: "600",
  },
  confirmButton: {
    flex: 1,
    backgroundColor: "#0071e3",
    borderRadius: 12,
    padding: 14,
    marginLeft: 8,
    alignItems: "center",
  },
  confirmButtonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
  },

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

  tabWrapper: {
    flexDirection: "row",
    backgroundColor: "#EFEFF4",
    borderRadius: 10,
    marginBottom: 20,
    overflow: "hidden",
  },

  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFEFF4",
  },

  tabBtnActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  tabText: {
    fontSize: 15,
    color: "#8E8E93",
    fontWeight: "500",
  },

  tabTextActive: {
    color: "#007AFF",
    fontWeight: "600",
  },

  uploadBtn: {
    marginTop: 16,
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  uploadBtnText: {
    fontSize: 17,
    color: "#FFFFFF",
    fontWeight: "600",
  },

  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
  },

  quantityButton: {
    backgroundColor: "#EFEFF4",
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 12,
    minWidth: 40,
    alignItems: "center",
  },

  quantityButtonText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#007AFF",
  },

  quantityValue: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1C1C1E",
  },

  photoBox: {
    backgroundColor: "#f2f2f2",
    height: 180,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  submitBtn: {
    // marginTop: 10,
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  submitBtnText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
});

// import React, { useState } from 'react';
// import {
//   View, Text, TextInput, TouchableOpacity, Image,
//   ScrollView, Modal, ActivityIndicator, Alert, StyleSheet
// } from 'react-native';
// import Api from "../Utils/Api";
// import { showToast } from "../Components/showToast.jsx";
// import { useSelector } from 'react-redux';
// import { Picker } from '@react-native-picker/picker';

// const GateInScreen = () => {
//   const [containerId, setContainerId] = useState('');
//   const [items, setItems] = useState([]);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [quantity, setQuantity] = useState(0);
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [selectedLocation, setSelectedLocation] = useState(null);

//   const getLocation = useSelector((state) => state.werehouse.list);
//   // console.log("getLocation: ", getLocation);

//   const fetchItems = async (id) => {
//     if (!id) return;
//     setLoading(true);
//     try {
//       const response = await Api.get(`/api/container/${id}`);
//       if (response.status === 200) {
//         setItems(response.data.data.items);
//       }
//     } catch (error) {
//       showToast("error", "Server error", error.response?.data?.message || "Internal server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleItemSelection = (item) => {
//     // console.log("item: ", item);

//     setSelectedItems(prev => {
//       // console.log("prev: ", prev);

//       const isSelected = prev.some(selected => selected.id === item.id);
//       // console.log("isSelected: ", isSelected);

//       return isSelected ? prev.filter(selected => selected.id !== item.id) : [...prev, item];
//     });
//   };

//   const selectAllItems = () => {
//     // console.log("setSelectedItems:", setSelectedItems);

//     setSelectedItems(selectedItems.length === items.length ? [] : [...items]);
//   };

//   const handlePartialGetin = (item) => {
//     setSelectedItem(item);
//     setQuantity(item.quantity);
//     setIsModalVisible(true);
//   };

//   const adjustQuantity = (amount) => {
//     const newQuantity = quantity + amount;
//     if (newQuantity >= 1 && newQuantity <= (selectedItem?.quantity || 10)) {
//       setQuantity(newQuantity);
//     }
//   };

//   const handleSubmit = () => {
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       setIsModalVisible(false);
//       Alert.alert(
//         'Success',
//         `Added ${quantity} of ${selectedItem.name} to inventory!`,
//         [{ text: 'OK' }]
//       );
//     }, 1000);
//   };

//   const handleApproveSelected = async () => {

//     if (!selectedLocation) {
//       showToast("error", "error warehouse", "Please select a location first");
//       return;
//     }

//     if (selectedItems.length === 0) {
//       showToast("error", "Error", "Please select at least one item");
//       return;
//     }

//     const shipmentItemIds = selectedItems.map(item => item.id);
//     const totalQuantity = selectedItems.reduce((sum, item) => sum + item.quantity, 0);

//     // console.log("shipmentItemIds: ", shipmentItemIds);
//     // console.log("totalQuantity: ", totalQuantity);

//     setLoading(true);
//     try {
//       const payload = {
//         warehouse_id: selectedLocation,
//         shipment_item_id: shipmentItemIds
//         // quantity: totalQuantity,
//       };

//       // console.log("payload: ", payload);

//       const response = await Api.post(`/api/shipment-items/gate-in`, payload);

//       console.log("response in handleApproveSelected: ", response);

//       if (response.status === 200) {
//         showToast("success", "Container Items", "Items created successfully");
//         setSelectedItems([]);
//       }

//     } catch (error) {
//       showToast("error", "Server error", error.response?.data?.message || "Internal server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>

//       {/* Search Container */}
//       <View style={styles.searchContainer}>
//         <View style={styles.searchInputContainer}>
//           <Image
//             source={{ uri: 'https://cdn-icons-png.flaticon.com/512/151/151773.png' }}
//             style={styles.searchIcon}
//           />
//           <TextInput
//             placeholder="Enter Container ID..."
//             placeholderTextColor="#8e8e93"
//             value={containerId}
//             onChangeText={setContainerId}
//             style={styles.searchInput}
//           />
//         </View>
//         <TouchableOpacity
//           style={styles.searchButton}
//           onPress={() => fetchItems(containerId)}
//           disabled={!containerId || loading}
//         >
//           <Text style={styles.searchButtonText}>Search</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Location Dropdown - Only shows when items are available */}
//       {items.length > 0 && (
//         <View style={styles.dropdownContainer}>
//           <Text style={styles.dropdownLabel}>Select Location:</Text>
//           <View style={styles.pickerContainer}>
//             <Picker
//               selectedValue={selectedLocation}
//               onValueChange={(itemValue) => setSelectedLocation(itemValue)}
//               style={styles.picker}
//               dropdownIconColor="#0071e3"
//             >
//               <Picker.Item label="Select a location" value={null} />
//               {getLocation?.map((location) => (
//                 <Picker.Item
//                   key={location.id}
//                   label={location.name}
//                   value={location.id}
//                 />
//               ))}
//             </Picker>
//           </View>
//         </View>
//       )}

//       {/* Selection Controls */}
//       {selectedItems.length > 0 && (
//         <View style={styles.selectionControls}>
//           <TouchableOpacity onPress={selectAllItems}>
//             <Text style={styles.selectAllText}>
//               {selectedItems.length === items.length ? 'Deselect All' : 'Select All'}
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={handleApproveSelected}
//             style={styles.approveButton}
//           // disabled={!selectedLocation}
//           >
//             <Text style={styles.approveButtonText}>APPROVE</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Loading Indicator */}
//       {loading && (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#0071e3" />
//         </View>
//       )}

//       {/* Results Container */}
//       <ScrollView contentContainerStyle={styles.resultsContainer}>
//         {!loading && (items.length > 0 ? (
//           items.map((item) => (
//             <View
//               key={item.id}
//               style={[
//                 styles.itemContainer,
//                 selectedItems.some(selected => selected.id === item.id) && styles.selectedItemContainer
//               ]}
//             >
//               <TouchableOpacity
//                 style={styles.itemCard}
//                 onPress={() => toggleItemSelection(item)}
//               >
//                 <View style={styles.itemContent}>
//                   <Image
//                     source={{ uri: item.image || "https://images.unsplash.com/photo-1603739903239-8b6e64c3b185" }}
//                     style={styles.itemImage}
//                   />
//                   <View style={styles.itemDetails}>
//                     <Text style={styles.itemName}>{item.name}</Text>
//                     <Text style={styles.itemId}>ID: {item.id}</Text>
//                     <View style={styles.itemMeta}>
//                       <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
//                       <TouchableOpacity
//                         style={styles.partialGetinButton}
//                         onPress={() => handlePartialGetin(item)}
//                       >
//                         <Text style={styles.partialGetinButtonText}>PARTIAL GETIN</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 </View>
//               </TouchableOpacity>
//             </View>
//           ))
//         ) : (
//           <View style={styles.noResultsContainer}>
//             <Image
//               source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4076/4076406.png' }}
//               style={styles.noResultsIcon}
//             />
//             <Text style={styles.noResultsTitle}>Container not found</Text>
//             <Text style={styles.noResultsSubtitle}>Try a different container id</Text>
//           </View>
//         ))}
//       </ScrollView>

//       {/* Partial Getin Modal */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={isModalVisible}
//         onRequestClose={() => setIsModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             {loading ? (
//               <View style={styles.modalLoading}>
//                 <ActivityIndicator size="large" color="#0071e3" />
//                 <Text style={styles.modalLoadingText}>Processing...</Text>
//               </View>
//             ) : (
//               <>
//                 <Text style={styles.modalTitle}>Partial Getin</Text>
//                 <Image
//                   source={{ uri: selectedItem?.image || "https://images.unsplash.com/photo-1603739903239-8b6e64c3b185" }}
//                   style={styles.modalImage}
//                 />
//                 <Text style={styles.modalItemName}>{selectedItem?.name}</Text>
//                 <Text style={styles.modalItemId}>ID: {selectedItem?.id}</Text>
//                 <View style={styles.quantityContainer}>
//                   <Text style={styles.quantityLabel}>Quantity</Text>
//                   <View style={styles.quantityControls}>
//                     <TouchableOpacity
//                       style={styles.quantityButton}
//                       onPress={() => adjustQuantity(-1)}
//                     >
//                       <Text style={styles.quantityButtonText}>-</Text>
//                     </TouchableOpacity>
//                     <Text style={styles.quantityValue}>{quantity}</Text>
//                     <TouchableOpacity
//                       style={styles.quantityButton}
//                       onPress={() => adjustQuantity(1)}
//                     >
//                       <Text style={styles.quantityButtonText}>+</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </View>
//                 <View style={styles.modalButtons}>
//                   <TouchableOpacity
//                     style={styles.cancelButton}
//                     onPress={() => setIsModalVisible(false)}
//                   >
//                     <Text style={styles.cancelButtonText}>Cancel</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     style={styles.confirmButton}
//                     onPress={handleSubmit}
//                   >
//                     <Text style={styles.confirmButtonText}>Confirm</Text>
//                   </TouchableOpacity>
//                 </View>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default GateInScreen;

// const styles = StyleSheet.create({
//   // Container Styles
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f7',
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   resultsContainer: {
//     padding: 16,
//   },
//   noResultsContainer: {
//     alignItems: 'center',
//     padding: 40,
//   },

//   // Search Section Styles
//   searchContainer: {
//     flexDirection: 'row',
//     padding: 12,
//     margin: 16,
//     marginBottom: 8,
//   },
//   searchInputContainer: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#e5e5ea',
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     height: 40,
//   },
//   searchIcon: {
//     width: 18,
//     height: 18,
//     tintColor: '#636366',
//     marginRight: 8,
//   },
//   searchInput: {
//     flex: 1,
//     height: '100%',
//     fontSize: 17,
//     color: '#000',
//   },
//   searchButton: {
//     width: 80,
//     height: 40,
//     borderRadius: 10,
//     backgroundColor: '#0071e3',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: 10,
//   },
//   searchButtonText: {
//     color: 'white',
//     fontSize: 17,
//   },

//   // Location Dropdown Styles
//   dropdownContainer: {
//     paddingHorizontal: 16,
//     marginBottom: 12,
//   },
//   dropdownLabel: {
//     fontSize: 16,
//     color: '#1c1c1e',
//     marginBottom: 8,
//     fontWeight: '500',
//   },
//   pickerContainer: {
//     borderWidth: 1,
//     borderColor: '#d1d1d6',
//     borderRadius: 10,
//     backgroundColor: '#fff',
//     overflow: 'hidden',
//   },
//   picker: {
//     height: 50,
//     width: '100%',
//     color: '#1c1c1e',
//   },

//   // Selection Controls (Gmail style)
//   selectionControls: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     backgroundColor: '#e5e5ea',
//     borderBottomWidth: 0.5,
//     borderBottomColor: '#d1d1d6',
//   },
//   selectAllText: {
//     color: '#0071e3',
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   approveButton: {
//     backgroundColor: '#30d158',
//     borderRadius: 8,
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//   },
//   approveButtonText: {
//     color: 'white',
//     fontWeight: '600',
//     fontSize: 14,
//   },

//   // Item Styles
//   itemContainer: {
//     marginBottom: 12,
//     borderRadius: 12,
//     overflow: 'hidden',
//   },
//   selectedItemContainer: {
//     backgroundColor: '#e8f4ff',
//     borderColor: '#0071e3',
//     borderWidth: 1,
//   },
//   itemCard: {
//     backgroundColor: '#fff',
//     padding: 16,
//     borderWidth: 0.5,
//     borderColor: '#d1d1d6',
//   },
//   itemContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   itemImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 8,
//     marginRight: 16,
//   },
//   itemDetails: {
//     flex: 1,
//   },
//   itemName: {
//     fontSize: 17,
//     fontWeight: '600',
//     color: '#1c1c1e',
//     marginBottom: 4,
//   },
//   itemId: {
//     fontSize: 15,
//     color: '#636366',
//     marginBottom: 8,
//   },
//   itemMeta: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   itemQuantity: {
//     fontSize: 15,
//     color: '#636366',
//   },
//   partialGetinButton: {
//     backgroundColor: '#f97316',
//     paddingVertical: 6,
//     paddingHorizontal: 10,
//     borderRadius: 6,
//   },
//   partialGetinButtonText: {
//     color: 'white',
//     fontSize: 13,
//     fontWeight: '600',
//   },

//   // Modal Styles
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   modalContainer: {
//     backgroundColor: '#f5f5f7',
//     borderRadius: 12,
//     margin: 20,
//     padding: 24,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: '600',
//     color: '#1c1c1e',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   modalImage: {
//     width: '100%',
//     height: 200,
//     borderRadius: 12,
//     marginBottom: 16,
//     backgroundColor: '#e5e5ea',
//   },
//   modalItemName: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#1c1c1e',
//     textAlign: 'center',
//     marginBottom: 4,
//   },
//   modalItemId: {
//     fontSize: 16,
//     color: '#636366',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   modalLoading: {
//     padding: 40,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalLoadingText: {
//     marginTop: 16,
//     fontSize: 17,
//     color: '#8e8e93',
//   },

//   // Quantity Control Styles
//   quantityContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 24,
//     paddingHorizontal: 20,
//   },
//   quantityLabel: {
//     fontSize: 17,
//     color: '#1c1c1e',
//   },
//   quantityControls: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   quantityButton: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#e5e5ea',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   quantityButtonText: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#1c1c1e',
//   },
//   quantityValue: {
//     fontSize: 22,
//     fontWeight: '500',
//     marginHorizontal: 20,
//     minWidth: 30,
//     textAlign: 'center',
//   },

//   // Modal Button Styles
//   modalButtons: {
//     flexDirection: 'row',
//     marginTop: 8,
//   },
//   cancelButton: {
//     flex: 1,
//     backgroundColor: '#e5e5ea',
//     borderRadius: 12,
//     padding: 14,
//     marginRight: 8,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     fontSize: 17,
//     fontWeight: '600',
//   },
//   confirmButton: {
//     flex: 1,
//     backgroundColor: '#0071e3',
//     borderRadius: 12,
//     padding: 14,
//     marginLeft: 8,
//     alignItems: 'center',
//   },
//   confirmButtonText: {
//     color: 'white',
//     fontSize: 17,
//     fontWeight: '600',
//   },
// });
