import React, { Suspense, lazy } from "react";
import { useState, useEffect } from "react";
import { ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

// import SignupScreen from './..creens/Signup.jsx';
import LoginScreen from "./../Screens/Login.jsx";
import AdminHomeScreen from "../Screens/AdminHomePage.jsx";
import AdminCheckContainerScreen from "../Screens/CheckContainer.jsx";
import AdminUserScreen from "../Screens/User.jsx";
import AdminUserHistoryScreen from "../Screens/UserHistory.jsx";
import AdminInventroyScreen from "../Screens/Inventroy.jsx";
import AdminInventoryHistoryScreen from "../Screens/InventoryHistory.jsx";
import AdminTrackingScreen from "../Screens/Tracking.jsx";
import AdminHistoryScreen from "../Screens/History.jsx";
import AdminCreateScreen from "../Screens/Create.jsx";
import AdminWareHouseScreen from "../Screens/WareHouse.jsx";
import AdminSupplierScreen from "../Screens/Supplier.jsx";
import AdminShipmentScreen from "../Screens/Shippment.jsx";
import GateInScreen from "../Screens/GateIn.jsx";
import GiveOutScreen from "../Screens/GateOut.jsx";
import AdminLocationScreen from "../Screens/Location.jsx";

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const user = useSelector((state) => state.user.currentUser);
  const token = user?.token;
  const role = user?.role;

  // console.log("App navigator: token", token);
  // console.log("App navigator role: ", role);

  return (
    <NavigationContainer>
      {/* 👇 Add key to force rerender when token or role changes */}
      <Stack.Navigator
        key={token ? `${role}-${token}` : "guest"}
        screenOptions={{ headerShown: false }}
      >
        {!token ? (
          <Stack.Screen
            name="login"
            component={LoginScreen}
          />
        ) : role === 2 ? (
         <>
          <Stack.Screen
            name="login"
            component={LoginScreen}
          
          />
          <Stack.Screen
            name="AdminHome"
            component={AdminHomeScreen}
         
          />
          <Stack.Screen
            name="checkContainer"
            component={AdminCheckContainerScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="create"
            component={AdminCreateScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="user"
            component={AdminUserScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="user-history"
            component={AdminUserHistoryScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="inventory"
            component={AdminInventroyScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          
          <Stack.Screen
            name="inventory-history"
            component={AdminInventoryHistoryScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          
          <Stack.Screen
            name="tracking"
            component={AdminTrackingScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />


          <Stack.Screen
            name="history"
            component={AdminHistoryScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />

          <Stack.Screen
            name="WareHouse"
            component={AdminWareHouseScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="Supplier"
            component={AdminSupplierScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="Shipment"
            component={AdminShipmentScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="GateIn"
            component={GateInScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
          <Stack.Screen
            name="GateOut"
            component={GiveOutScreen}
            options={{
              headerShown: true,
              headerTitle: "",
            }}
          />
        </>
        ) : (
          <Stack.Screen name="login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;

//  {!token ? (
//         <Stack.Screen name="login" component={LoginScreen} options={{
//           headerShown: false,
//           // headerTitle: "",
//         }} />
//       ) : role === 2 ? (
//         <>
//           <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{
//             headerShown: false,
//             // headerTitle: "",
//           }} />

//           <Stack.Screen
//             name="checkContainer"
//             component={AdminCheckContainerScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }} />

//           <Stack.Screen
//             name="create"
//             component={AdminCreateScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }} />

//           <Stack.Screen
//             name="WareHouse"
//             component={AdminWareHouseScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }} />

//           <Stack.Screen
//             name="Supplier"
//             component={AdminSupplierScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }} />

//           <Stack.Screen
//             name="Shipment"
//             component={AdminShipmentScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }} />

//           <Stack.Screen
//             name="GateIn"
//             component={GateInScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }}
//           />

//           <Stack.Screen
//             name="GateOut"
//             component={GiveOutScreen}
//             options={{
//               headerShown: true,
//               headerTitle: "",
//             }}
//           />

//         </>
//       ) : (
//         <Stack.Screen name="login" component={LoginScreen} />
//       )}
