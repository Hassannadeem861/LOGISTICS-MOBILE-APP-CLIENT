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

const Shipment = () => {
  const [containerId, setContainerId] = useState("");
  const [shipmentData, setShipmentData] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false); // to show "no data" only after first search

  const SearchShipmentTrackingId = async () => {
    if (containerId.trim() === "") {
      alert("Please enter a shipment ID");
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const response = await Api.get(`/api/shipments?shipment_tracking_id=${containerId}`);
      setShipmentData(response.data.data || []);
    } catch (error) {
      alert("Error fetching shipment data.");
      setShipmentData([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>📦 Shipment ID: {item.shipment_tracking_id}</Text>
      <Text style={styles.details}>🚚 Status: {item.status}</Text>
      <Text style={styles.details}>📍 Origin: {item.origin}</Text>
      <Text style={styles.details}>🏁 Destination: {item.destination}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        
        <TextInput
          placeholder="Enter shipment ID"
          placeholderTextColor="#999"
          value={containerId}
          onChangeText={setContainerId}
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={SearchShipmentTrackingId}>
          <LinearGradient colors={["#5063BF", "#5063BF"]} style={styles.addButtonGradient}>
            <Ionicons name="search" size={20} color="white" />
            <Text style={styles.addButtonText}>Search</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={shipmentData}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 100 }}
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

export default Shipment;





























// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   Modal,
//   SafeAreaView,
//   ScrollView,
//   ActivityIndicator,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { Picker } from "@react-native-picker/picker";

// // Static data for dropdown
// const brandTypes = [
//   { id: "1", name: "Brand1" },
//   { id: "2", name: "Brand2" },
//   // { id: "3", name: "Brand C" },
//   // { id: "4", name: "Brand D" },
// ];

// const Shipment = () => {
//   const [shipments, setShipments] = useState([]);
//   const [rows, setRows] = useState([
//     {
//       id: "1",
//       receptWo: "",
//       receivedForm: "",
//       marka: "",
//       packetVgDes: "",
//       cartonsQuantity: "",
//       weight: "",
//       crm: "",
//       perQuantity: "",
//       packingRemarks: "",
//       brandType: "",
//     },
//   ]);

//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [deleteId, setDeleteId] = useState(null);
//   const [editingId, setEditingId] = useState(null);

//   // Add new row
//   const addNewRow = () => {
//     setRows([
//       ...rows,
//       {
//         id: Date.now().toString(),
//         receptWo: "",
//         receivedForm: "",
//         marka: "",
//         packetVgDes: "",
//         cartonsQuantity: "",
//         weight: "",
//         crm: "",
//         perQuantity: "",
//         packingRemarks: "",
//         brandType: "",
//         location: "",
//         status: "",
//         priority: "",
//       },
//     ]);
//   };

//   // Remove row
//   const removeRow = (id) => {
//     if (rows.length > 1) {
//       setRows(rows.filter((row) => row.id !== id));
//     } else {
//       alert("At least one row must remain");
//     }
//   };

//   // Update row field
//   const updateRow = (id, field, value) => {
//     setRows(
//       rows.map((row) => (row.id === id ? { ...row, [field]: value } : row))
//     );
//   };

//   // Save all rows as shipment
//   const saveShipment = () => {
//     setIsLoading(true);

//     // Validate all rows
//     const isValid = rows.every(
//       (row) => row.receptWo && row.receivedForm && row.marka && row.brandType
//     );

//     if (!isValid) {
//       alert("Please fill all required fields in all rows");
//       setIsLoading(false);
//       return;
//     }

//     setTimeout(() => {
//       if (editingId) {
//         // Update existing shipment
//         setShipments(
//           shipments.map((shipment) =>
//             shipment.id === editingId ? { ...rows[0], id: editingId } : shipment
//           )
//         );
//       } else {
//         // Add new shipments
//         setShipments([...shipments, ...rows]);
//       }

//       // Reset form
//       setRows([
//         {
//           id: "1",
//           receptWo: "",
//           receivedForm: "",
//           marka: "",
//           packetVgDes: "",
//           cartonsQuantity: "",
//           weight: "",
//           crm: "",
//           perQuantity: "",
//           packingRemarks: "",
//           brandType: "",
//         },
//       ]);
//       setIsModalVisible(false);
//       setIsLoading(false);
//       setEditingId(null);
//     }, 500);
//   };

//   // Edit existing shipment
//   const handleEdit = (shipment) => {
//     setRows([
//       {
//         id: "1",
//         receptWo: shipment.receptWo,
//         receivedForm: shipment.receivedForm,
//         marka: shipment.marka,
//         packetVgDes: shipment.packetVgDes,
//         cartonsQuantity: shipment.cartonsQuantity,
//         weight: shipment.weight,
//         crm: shipment.crm,
//         perQuantity: shipment.perQuantity,
//         packingRemarks: shipment.packingRemarks,
//         brandType: shipment.brandType,
//         location: shipment.location,
//         status: shipment.status,
//         priority: shipment.priority,
//       },
//     ]);
//     setEditingId(shipment.id);
//     setIsModalVisible(true);
//   };

//   // Delete shipment
//   const handleDelete = (id) => setDeleteId(id);

//   const confirmDelete = () => {
//     setShipments(shipments.filter((item) => item.id !== deleteId));
//     setDeleteId(null);
//   };

//   // Render shipment item
//   const renderItem = ({ item }) => (
//     <View style={styles.itemContainer}>
//       <View style={styles.itemContent}>
//         <View style={styles.itemInfo}>
//           <Text style={styles.itemName}>RECEPT- NO: {item.receptWo}</Text>
//           <Text style={styles.itemDetail}>FORM: {item.receivedForm}</Text>
//           <Text style={styles.itemDetail}>MARKA: {item.marka}</Text>
//           <Text style={styles.itemDetail}>PACKET: {item.packetVgDes}</Text>
//           <Text style={styles.itemDetail}>CARTONS: {item.cartonsQuantity}</Text>
//           <Text style={styles.itemDetail}>WEIGHT: {item.weight}</Text>
//           <Text style={styles.itemDetail}>CRM: {item.crm}</Text>
//           <Text style={styles.itemDetail}>QTY: {item.perQuantity}</Text>
//           <Text style={styles.itemDetail}>
//             BRAND:{" "}
//             {brandTypes.find((b) => b.id === item.brandType)?.name || "N/A"}
//           </Text>
//           <Text style={styles.itemDetail}>LOCATION: {item.location}</Text>
//           <Text style={styles.itemDetail}>STATUS: {item.status}</Text>
//           <Text style={styles.itemDetail}>PRIORITY: {item.priority}</Text>
//           {item.packingRemarks && (
//             <Text style={styles.itemDetail}>
//               REMARKS: {item.packingRemarks}
//             </Text>
//           )}
//         </View>
//         <View style={styles.itemActions}>
//           <TouchableOpacity onPress={() => handleEdit(item)}>
//             <Ionicons name="pencil" size={20} color="#007AFF" />
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => handleDelete(item.id)}
//             style={{ marginLeft: 15 }}
//           >
//             <Ionicons name="trash" size={20} color="#FF3B30" />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       {/* Header with Add Button */}
//       <View style={styles.headerContainer}>
//         {/* <Text style={styles.header}>Shipment Records</Text> */}
//         <TouchableOpacity
//           style={styles.addButton}
//           onPress={() => {
//             setEditingId(null);
//             setIsModalVisible(true);
//           }}
//         >
//           <LinearGradient
//             colors={["#5063BF", "#5063BF"]}
//             style={styles.addButtonGradient}
//           >
//             <Ionicons name="add" size={20} color="white" />
//             <Text style={styles.addButtonText}>New Shipment</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </View>

//       {/* Shipments List */}
//       <FlatList
//         data={shipments}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.listContainer}
//         ListEmptyComponent={
//           <View style={styles.emptyState}>
//             <Ionicons name="cube-outline" size={52} color="#D1D1D6" />
//             <Text style={styles.emptyText}>No shipments added yet</Text>
//             <Text style={styles.emptySubtext}>Tap "New Shipment" to add</Text>
//           </View>
//         }
//       />

//       {/* Add/Edit Modal */}
//       <Modal visible={isModalVisible} animationType="slide">
//         <SafeAreaView style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <TouchableOpacity onPress={() => setIsModalVisible(false)}>
//               <Text style={styles.modalCloseText}>Cancel</Text>
//             </TouchableOpacity>
//             <Text style={styles.modalTitle}>
//               {editingId ? "Edit Shipment" : "Add Shipment"}
//             </Text>
//             <TouchableOpacity onPress={saveShipment} disabled={isLoading}>
//               {isLoading ? (
//                 <ActivityIndicator color="#007AFF" />
//               ) : (
//                 <Text style={styles.modalSaveText}>Save</Text>
//               )}
//             </TouchableOpacity>
//           </View>

//           <ScrollView style={styles.modalContent}>
//             {rows.map((row, index) => (
//               <View key={row.id} style={styles.rowContainer}>
//                 <View style={styles.rowHeader}>
//                   <Text style={styles.rowTitle}>Item {index + 1}</Text>
//                   {rows.length > 1 && (
//                     <TouchableOpacity onPress={() => removeRow(row.id)}>
//                       <Ionicons name="trash" size={20} color="#FF3B30" />
//                     </TouchableOpacity>
//                   )}
//                 </View>

//                 {/* Required Fields */}
//                 <Text style={styles.inputLabel}>RECEPT-NO *</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.receptWo}
//                   onChangeText={(text) => updateRow(row.id, "receptWo", text)}
//                 />

//                 <Text style={styles.inputLabel}>RECEIVED-FORM *</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.receivedForm}
//                   onChangeText={(text) =>
//                     updateRow(row.id, "receivedForm", text)
//                   }
//                 />

//                 <Text style={styles.inputLabel}>MARKA *</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.marka}
//                   onChangeText={(text) => updateRow(row.id, "marka", text)}
//                 />

//                 {/* Other Fields */}
//                 <Text style={styles.inputLabel}>PACKET-DESCRIPTION</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.packetVgDes}
//                   onChangeText={(text) =>
//                     updateRow(row.id, "packetVgDes", text)
//                   }
//                 />

//                 <Text style={styles.inputLabel}>CARTONS-QUANTITY</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.cartonsQuantity}
//                   onChangeText={(text) =>
//                     updateRow(row.id, "cartonsQuantity", text)
//                   }
//                   keyboardType="numeric"
//                 />

//                 <Text style={styles.inputLabel}>WEIGHT</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.weight}
//                   onChangeText={(text) => updateRow(row.id, "weight", text)}
//                   keyboardType="numeric"
//                 />

//                 <Text style={styles.inputLabel}>CRM</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.crm}
//                   onChangeText={(text) => updateRow(row.id, "crm", text)}
//                 />

//                 <Text style={styles.inputLabel}>PER-QUANTITY</Text>
//                 <TextInput
//                   style={styles.input}
//                   value={row.perQuantity}
//                   onChangeText={(text) =>
//                     updateRow(row.id, "perQuantity", text)
//                   }
//                   keyboardType="numeric"
//                 />

//                 <Text style={styles.inputLabel}>PACKING-REMARKS</Text>
//                 <TextInput
//                   style={[styles.input, styles.multilineInput]}
//                   value={row.packingRemarks}
//                   onChangeText={(text) =>
//                     updateRow(row.id, "packingRemarks", text)
//                   }
//                   multiline
//                 />

//                 {/* Dropdown for Brand Type */}
//                 <Text style={styles.inputLabel}>BRAND-TYPE *</Text>
//                 <View style={styles.dropdownContainer}>
//                   {brandTypes.map((type) => (
//                     <TouchableOpacity
//                       key={type.id}
//                       style={[
//                         styles.dropdownOption,
//                         row.brandType === type.id &&
//                           styles.dropdownOptionSelected,
//                       ]}
//                       onPress={() => updateRow(row.id, "brandType", type.id)}
//                     >
//                       <Text
//                         style={[
//                           styles.dropdownOptionText,
//                           row.brandType === type.id &&
//                             styles.dropdownOptionTextSelected,
//                         ]}
//                       >
//                         {type.name}
//                       </Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               </View>
//             ))}

//             {/* Add Row Button */}
//             <TouchableOpacity style={styles.addRowButton} onPress={addNewRow}>
//               <Text style={styles.addRowButtonText}>+ Add Another Item</Text>
//             </TouchableOpacity>
//           </ScrollView>
//         </SafeAreaView>
//       </Modal>

//       {/* Delete Confirmation Modal */}
//       <Modal visible={!!deleteId} transparent animationType="fade">
//         <View style={styles.deleteModalContainer}>
//           <View style={styles.deleteModalContent}>
//             <Text style={styles.deleteModalTitle}>Delete Shipment?</Text>
//             <Text style={styles.deleteModalText}>
//               This will permanently remove the shipment record.
//             </Text>
//             <View style={styles.deleteModalButtons}>
//               <TouchableOpacity
//                 style={[styles.deleteModalButton, styles.cancelButton]}
//                 onPress={() => setDeleteId(null)}
//               >
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.deleteModalButton, styles.deleteButton]}
//                 onPress={confirmDelete}
//               >
//                 <Text style={styles.deleteButtonText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#F8F8FA",
//   },
//   headerContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 16,
//     backgroundColor: "#FFFFFF",
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E5EA",
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: "600",
//     color: "#1C1C1E",
//   },
//   addButton: {
//     borderRadius: 25,
//     // height: 50,
//     justifyContent: "center",
//     alignItems: "center",
//     // width: 330,
//     overflow: "hidden",
//   },
//   addButtonGradient: {
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   addButtonText: {
//     color: "#fff",
//     fontSize: 20,
//     fontWeight: "600",
//     fontFamily: "System",
//     marginLeft: 5,
//   },
//   listContainer: {
//     padding: 16,
//     paddingBottom: 20,
//   },
//   itemContainer: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   itemContent: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   itemInfo: {
//     flex: 1,
//   },
//   itemName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#1C1C1E",
//     marginBottom: 4,
//   },
//   itemDetail: {
//     fontSize: 14,
//     color: "#636366",
//     marginBottom: 2,
//   },
//   itemActions: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   emptyState: {
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 40,
//   },
//   emptyText: {
//     fontSize: 16,
//     color: "#8E8E93",
//     marginTop: 16,
//   },
//   emptySubtext: {
//     fontSize: 14,
//     color: "#AEAEB2",
//     marginTop: 4,
//   },
//   // Modal styles
//   modalContainer: {
//     flex: 1,
//     backgroundColor: "#F8F8FA",
//   },
//   modalHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E5EA",
//     backgroundColor: "#FFFFFF",
//   },
//   modalCloseText: {
//     color: "#007AFF",
//     fontSize: 16,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#1C1C1E",
//   },
//   modalSaveText: {
//     color: "#007AFF",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   modalContent: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: "#FFFFFF",
//   },
//   rowContainer: {
//     marginBottom: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: "#F2F2F7",
//     paddingBottom: 15,
//   },
//   rowHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   rowTitle: {
//     fontWeight: "bold",
//     fontSize: 16,
//     color: "#1C1C1E",
//   },
//   inputGroup: {
//     marginBottom: 15,
//   },
//   inputLabel: {
//     fontSize: 14,
//     color: "#8E8E93",
//     marginBottom: 6,
//   },
//   input: {
//     fontSize: 16,
//     padding: 12,
//     backgroundColor: "#F2F2F7",
//     borderRadius: 8,
//     color: "#1C1C1E",
//   },
//   multilineInput: {
//     minHeight: 80,
//     textAlignVertical: "top",
//   },
//   dropdownContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     marginTop: 6,
//   },
//   dropdownOption: {
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     marginRight: 8,
//     marginBottom: 8,
//     borderRadius: 8,
//     backgroundColor: "#F2F2F7",
//   },
//   dropdownOptionSelected: {
//     backgroundColor: "#007AFF",
//   },
//   dropdownOptionText: {
//     fontSize: 14,
//     color: "#1C1C1E",
//   },
//   dropdownOptionTextSelected: {
//     color: "#FFFFFF",
//   },
//   addRowButton: {
//     backgroundColor: "#F2F2F7",
//     padding: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     // marginTop: 3,
//   },
//   addRowButtonText: {
//     color: "#007AFF",
//     fontWeight: "500",
//   },
//   // Delete modal styles
//   deleteModalContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0,0,0,0.5)",
//   },
//   deleteModalContent: {
//     width: "80%",
//     backgroundColor: "#FFFFFF",
//     borderRadius: 14,
//     overflow: "hidden",
//   },
//   deleteModalTitle: {
//     fontSize: 18,
//     fontWeight: "600",
//     textAlign: "center",
//     marginTop: 20,
//     marginBottom: 8,
//     color: "#1C1C1E",
//   },
//   deleteModalText: {
//     fontSize: 14,
//     color: "#8E8E93",
//     textAlign: "center",
//     marginBottom: 20,
//     paddingHorizontal: 16,
//   },
//   deleteModalButtons: {
//     flexDirection: "row",
//     borderTopWidth: 1,
//     borderTopColor: "#E5E5EA",
//   },
//   deleteModalButton: {
//     flex: 1,
//     padding: 16,
//     alignItems: "center",
//   },
//   cancelButton: {
//     borderRightWidth: 1,
//     borderRightColor: "#E5E5EA",
//   },
//   cancelButtonText: {
//     color: "#007AFF",
//     fontWeight: "600",
//   },
//   deleteButtonText: {
//     color: "#FF3B30",
//     fontWeight: "600",
//   },
// });

// export default Shipment;
