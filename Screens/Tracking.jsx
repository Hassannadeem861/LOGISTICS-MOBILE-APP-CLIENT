import { View, Text, StyleSheet, Platform } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';

const TrackingTimeline = () => {
  const steps = [
    {
      id: 1,
      title: 'Picked from Supplier',
      hindiTitle: 'Supplier se saman pick hua',
      description: 'Your order has been collected from the supplier',
      time: '10:30 AM',
      icon: 'inventory',
      completed: true,
    },
    {
      id: 2,
      title: 'Loaded on Ship',
      hindiTitle: 'Ship pe load hua',
      description: 'Your order has been loaded onto the vessel',
      time: '12:45 PM',
      icon: 'local-shipping',
      completed: true,
    },
    {
      id: 3,
      title: 'In Transit',
      hindiTitle: 'Transit mein hai',
      description: 'Your order is now in transit',
      time: '02:30 PM',
      icon: 'flight',
      completed: true,
    },
    {
      id: 4,
      title: 'Arrived at Port',
      hindiTitle: 'Port pe pohanch gaya',
      description: 'Your order has arrived at the destination port',
      time: '08:15 AM',
      icon: 'anchor',
      completed: true,
    },
    {
      id: 5,
      title: 'Transferred to Govt Warehouse',
      hindiTitle: 'Govt warehouse mein gaya',
      description: 'Your order is being processed at customs',
      time: '10:00 AM',
      icon: 'warehouse',
      completed: false,
    },
    {
      id: 6,
      title: 'Sent to Local Warehouse',
      hindiTitle: 'Local warehouse mein gaya',
      description: 'Your order is being routed to local facility',
      time: '',
      icon: 'store',
      completed: false,
    },
    {
      id: 7,
      title: 'Delivered to Client',
      hindiTitle: 'Client ko deliver hua',
      description: 'Your order has been delivered',
      time: '',
      icon: 'package',
      completed: false,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Order Tracking</Text>
      <Text style={styles.subHeader}>Estimated delivery: July 20, 2023</Text>
      
      <View style={styles.timelineContainer}>
        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepContainer}>
            {/* Timeline dot and connector */}
            <View style={styles.timeline}>
              <View
                style={[
                  styles.dot,
                  step.completed ? styles.completedDot : styles.pendingDot,
                ]}
              />
              {index !== steps.length - 1 && (
                <View
                  style={[
                    styles.connector,
                    step.completed ? styles.completedConnector : styles.pendingConnector,
                  ]}
                />
              )}
            </View>
            
            {/* Step content */}
            <View style={styles.stepContent}>
              <View style={styles.stepHeader}>
                <MaterialIcons
                  name={step.icon}
                  size={24}
                  color={step.completed ? '#007AFF' : '#8E8E93'}
                  style={styles.icon}
                />
                <Text style={[styles.stepTitle, step.completed ? styles.completedText : styles.pendingText]}>
                  {step.title}
                </Text>
                {step.time ? (
                  <Text style={[styles.stepTime, step.completed ? styles.completedText : styles.pendingText]}>
                    {step.time}
                  </Text>
                ) : null}
              </View>
              
              <Text style={[styles.stepDescription, step.completed ? styles.completedDesc : styles.pendingDesc]}>
                {step.description}
              </Text>
              
              <Text style={[styles.hindiText, step.completed ? styles.completedDesc : styles.pendingDesc]}>
                {step.hindiTitle}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
    color: '#000000',
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Display' : 'Roboto',
  },
  subHeader: {
    fontSize: 16,
    color: '#636366',
    marginBottom: 24,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  timelineContainer: {
    marginLeft: 12,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    minHeight: 60, // Ensure consistent height for all steps
  },
  timeline: {
    width: 32,
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    zIndex: 1,
  },
  completedDot: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  pendingDot: {
    backgroundColor: '#FFFFFF',
    borderColor: '#C7C7CC',
  },
  connector: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  completedConnector: {
    backgroundColor: '#007AFF',
  },
  pendingConnector: {
    backgroundColor: '#E5E5EA',
  },
  stepContent: {
    flex: 1,
    marginLeft: 8,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  icon: {
    marginRight: 12,
  },
  stepTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  stepTime: {
    fontSize: 15,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  stepDescription: {
    fontSize: 15,
    marginLeft: 36,
    marginBottom: 2,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  hindiText: {
    fontSize: 14,
    marginLeft: 36,
    fontStyle: 'italic',
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  completedText: {
    color: '#000000',
  },
  pendingText: {
    color: '#8E8E93',
  },
  completedDesc: {
    color: '#636366',
  },
  pendingDesc: {
    color: '#AEAEB2',
  },
});

export default TrackingTimeline;




















// import React from "react";
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   TouchableOpacity,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { dummyTrackingMap } from "../Utils/dummyTrackingMap";

// const TrackingScreen = ({ itemId }) => {
//   const tracking = dummyTrackingMap[itemId] || [];

//   return (
//     <View style={styles.container}>
//       {/* Item Header */}
//       <View style={styles.itemHeader}>
//         {/* <Text style={styles.itemIdText}>Item ID: {itemId}</Text> */}
//         <Text style={styles.itemIdText}>Tracking</Text>
//       </View>

//       {/* Tracking List */}
//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {tracking.length === 0 ? (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyText}>No tracking history found</Text>
//           </View>
//         ) : (
//           tracking.map((entry, index) => (
//             <View key={index} style={styles.card}>
//               <View style={styles.cardHeader}>
//                 <Text style={styles.cardTitle}>
//                   {entry.type} • {entry.status}
//                 </Text>
//                 <Text style={styles.cardDate}>{entry.date}</Text>
//               </View>

//               <View style={styles.detailRow}>
//                 <Text style={styles.detailLabel}>Location:</Text>
//                 <Text style={styles.detailText}>{entry.location}</Text>
//               </View>

//               {/* <View style={styles.detailRow}>
//                 <Text style={styles.detailLabel}>Quantity:</Text>
//                 <Text style={styles.detailText}>{entry.quantity}</Text>
//               </View> */}

//               {entry.mode && (
//                 <View style={styles.detailRow}>
//                   <Text style={styles.detailLabel}>Mode:</Text>
//                   <Text style={styles.detailText}>{entry.mode}</Text>
//                 </View>
//               )}

//               {entry.person && (
//                 <View style={styles.detailRow}>
//                   <Text style={styles.detailLabel}>Person:</Text>
//                   <Text style={styles.detailText}>{entry.person}</Text>
//                 </View>
//               )}
//             </View>
//           ))
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   itemHeader: {
//     padding: 12,
//     backgroundColor: "#FFFFFF",
//     borderBottomWidth: StyleSheet.hairlineWidth,
//     borderBottomColor: "#E5E5EA",
//   },
//   itemIdText: {
//     textAlign:"center",
//     fontSize: 20,
//     fontWeight:"600",
//     color: "#1C1C1E",
//     fontWeight: "500",
//   },
//   scrollContainer: {
//     padding: 10,
//   },
//   emptyState: {
//     padding: 20,
//     alignItems: "center",
//   },
//   emptyText: {
//     fontSize: 15,
//     color: "#8E8E93",
//   },
//   card: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 10,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.04,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   cardHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 8,
//   },
//   cardTitle: {
//     fontSize: 15,
//     fontWeight: "600",
//     color: "#000",
//   },
//   cardDate: {
//     fontSize: 13,
//     color: "#8E8E93",
//   },
//   detailRow: {
//     flexDirection: "row",
//     marginTop: 6,
//   },
//   detailLabel: {
//     fontSize: 14,
//     color: "#8E8E93",
//     width: 80,
//   },
//   detailText: {
//     fontSize: 14,
//     color: "#1C1C1E",
//     flex: 1,
//   },
// });

// export default TrackingScreen;