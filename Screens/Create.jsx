import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Api from "../Utils/Api.js";
import { showToast } from "../Components/showToast.jsx";
import globalFontStyle from "../Utils/globalFontStyles.js";
// import dummyTrackingData from "../Utils/dummyTrackingData.js";

const GateIn = ({ navigation }) => {
  const [itemName, setItemName] = useState("");
  const [itemDesciption, setItemDescription] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [itemWeight, setItemWeight] = useState("");
  const [clientName, setClientName] = useState("");
  const [loading, setLoading] = useState(false);

  // HANDLE TAKE PHOTO
  const handleTakePhoto = async () => {
    // console.log("handleTakePhoto: ");
  };

  // HANDLE SUBMIT
  const handleSubmit = async () => {
    console.log("Form is submit: ");

    dummyTrackingData.push({
      type: "Create Container",
      item: itemName,
      quantity: itemQuantity,
      weight: itemWeight,
      client: clientName,
      date: new Date().toLocaleString(),
    });

    showToast("success", "Container success", "Container created successfully");

    itemName("");
    itemDesciption("");
    itemQuantity("");
    clientName("");

    // setLoading(true);
    // try {
    //   const response = await Api.post(`/api/login`,
    //     {
    //       itemName, itemDesciption, itemQuantity, itemWeight, clientName

    //     }
    //   );

    //   if (response?.data) {
    //     showToast("success", "Container success", "Container created successfully");
    //     // navigation.replace("location");
    //     itemName("");
    //     itemDesciption("");
    //     itemQuantity("");
    //     clientName("");
    //   }
    // } catch (error) {
    //   showToast("error", "Login field", error.response?.data || "Email and password incorrect");
    //   console.log("❌ API Error: ", error.response?.data || error.message);
    // } finally {
    //   setLoading(false);
    // }
  };

  // JSX
  return (
    <View style={styles.container}>
      {/* Photo Section */}
      <TouchableOpacity style={styles.photoBox} onPress={handleTakePhoto}>
        <Ionicons name="camera-outline" size={32} color="#7f8c8d" />
        <Text style={styles.photoText}>Take photo</Text>
      </TouchableOpacity>

      {/* Form Fields */}
      <TextInput
        style={styles.input}
        placeholder="Item Name"
        value={itemName}
        onChangeText={setItemName}
      />

      <TextInput
        style={styles.input}
        placeholder="Item description"
        value={itemDesciption}
        onChangeText={setItemDescription}
      />

      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.halfInput]}
          placeholder="quantity"
          keyboardType="numeric"
          value={itemQuantity}
          onChangeText={setItemQuantity}
        />
        <TextInput
          style={[styles.input, styles.halfInput]}
          placeholder="weight"
          keyboardType="numeric"
          value={itemWeight}
          onChangeText={setItemWeight}
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Client name"
        value={clientName}
        onChangeText={setClientName}
      />

      {/* Submit Button */}
      <TouchableOpacity
        disabled={loading}
        style={globalFontStyle.loginButton}
        onPress={handleSubmit}
      >
        {loading ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <Text style={globalFontStyle.loginButtonText}>Create Delivery</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
  },
  photoBox: {
    backgroundColor: "#f2f2f2",
    height: 180,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  photoText: {
    marginTop: 8,
    fontSize: 16,
    color: "#7f8c8d",
  },
  input: {
    backgroundColor: "#f9f9f9",
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  halfInput: {
    width: "48%",
  },
  button: {
    backgroundColor: "#5063BF",
    borderRadius: 25,
    height: 50,
    marginTop: 16,
    alignItems: "center",
    elevation: 2,
  },
  buttonText: {
    margin: 12,
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "System",
  },
});

export default GateIn;
