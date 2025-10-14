import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { useDispatch } from "react-redux";
import { logout } from "../Redex/UserSlice";
import globalFontStyle from "../Utils/globalFontStyles";
import { showToast } from "../Components/showToast";

const Home = ({ navigation }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [activeButton, setActiveButton] = useState(null);

  const handleGateIn = () => {
    // setLoading(true);
    setActiveButton("gateIn");
    // setLoading(false);
    navigation.navigate("GateIn");
  };

  const handleGateOut = () => {
    // setLoading(true);
    setActiveButton("gateOut");
    // setLoading(false);
    navigation.navigate("GateOut");
  };

  const handleLogout = async () => {
    setActiveButton("logout");
    setLoading(true);
    try {
      await dispatch(logout());
      setTimeout(() => {
        navigation.navigate("login");
      }, 1500);
    } catch (error) {
      showToast("error", "Logout field", "Error in logout function");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    // setLoading(true);
    setActiveButton("create");
    // setLoading(false);
    navigation.navigate("create");
  };

  const handleUser = () => {
    // setLoading(true);
    setActiveButton("user");
    // setLoading(false);
    navigation.navigate("user");
  };

  const handleInventory = () => {
    // setLoading(true);
    setActiveButton("inventory");
    // setLoading(false);
    navigation.navigate("inventory");
  };

  const handleTracking = () => {
    // setLoading(true);
    setActiveButton("tracking");
    // setLoading(false);
    navigation.navigate("tracking");
  };

  const handleHistory = () => {
    // setLoading(true);
    setActiveButton("history");
    // setLoading(false);
    navigation.navigate("history");
  };

  const handleWareHouse = () => {
    // setLoading(true);
    setActiveButton("WareHouse");

    navigation.navigate("WareHouse");
  };

  const handleSupplier = () => {
    // setLoading(true);
    setActiveButton("Supplier");

    navigation.navigate("Supplier");
  };

  const handleShipment = () => {
    // setLoading(true);
    setActiveButton("Shipment");
    navigation.navigate("Shipment");
  };

  const handleCheckContainer = () => {
    // setLoading(true);
    setActiveButton("checkContainer");
    navigation.navigate("checkContainer");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topHeader}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/5968/5968940.png",
          }} // dummy app icon
          style={styles.appLogo}
        />
        <View style={styles.iconRow}>
          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/54/54481.png",
              }}
              style={styles.iconImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/1827/1827392.png",
              }}
              style={styles.iconImage}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Top Heading */}
      {/* <View style={styles.topHeader}>
        <Text style={styles.screenTitle}>Home</Text>
      </View> */}
      {/* User Card */}

      <View style={styles.userCard}>
        <View style={styles.userInfo}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.userName}>Muhammad hassan</Text>
            <Text style={styles.userRole}>Were House Agent</Text>
          </View>
        </View>
        {/* <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Today</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>158</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>624</Text>
            <Text style={styles.statLabel}>This Month</Text>
          </View>
        </View> */}
      </View>
      <View style={styles.actionsContainer}>
        {/* Users */}
        <TouchableOpacity
          onPress={handleUser}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "user" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "create" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/1077/1077114.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Users</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* inventory-history */}
        <TouchableOpacity
          onPress={handleInventory}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "inventory" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "create" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/2292/2292670.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Iventory</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* Create Container */}
        <TouchableOpacity
          onPress={handleCreate}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "create" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "create" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/7436/7436759.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Container</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* History Button */}
        <TouchableOpacity
          onPress={handleHistory}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "history" && styles.activeButton,
          ]}
        >
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/5358/5358100.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>History</Text>
          </>
        </TouchableOpacity>

        {/* /* Tracking Button */}
        <TouchableOpacity
          onPress={handleTracking}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "tracking" && styles.activeButton,
          ]}
        >
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3917/3917704.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Tracking</Text>
          </>
        </TouchableOpacity>

        {/* Create Warehouse */}
        <TouchableOpacity
          onPress={handleWareHouse}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "WareHouse" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "WareHouse" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3176/3176296.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Warehouse</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* Create Supplier */}
        <TouchableOpacity
          onPress={handleSupplier}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "Supplier" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "Supplier" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/1256/1256650.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Supplier</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* Create Shipment */}
        <TouchableOpacity
          onPress={handleShipment}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "Shipment" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "Shipment" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/681/681392.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Shipment</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* History Button */}
        <TouchableOpacity
          onPress={handleHistory}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "history" && styles.activeButton,
          ]}
        >
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/5358/5358100.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>History</Text>
          </>
        </TouchableOpacity>

        {/* Check container Button */}
        <TouchableOpacity
          onPress={handleCheckContainer}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "checkContainer" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "checkContainer" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/483/483356.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Check</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* Getin Button */}
        <TouchableOpacity
          onPress={handleGateIn}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateInButton,
            activeButton === "gateIn" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "gateIn" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/1828/1828490.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Gate In</Text>
          </>
          {/* )} */}
        </TouchableOpacity>

        {/* Getout Button */}
        <TouchableOpacity
          onPress={handleGateOut}
          disabled={loading}
          style={[
            styles.actionButton,
            styles.gateOutButton,
            activeButton === "gateOut" && styles.activeButton,
          ]}
        >
          {/* {loading && activeButton === "gateOut" ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : ( */}
          <>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/1828/1828479.png",
              }}
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Gate Out</Text>
          </>
          {/* )} */}
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        onPress={handleLogout}
        // disabled={loading}
        style={[
          globalFontStyle.loginButton,
          styles.logoutButton,
          activeButton === "logout" && styles.activeLogoutButton,
        ]}
      >
        {loading && activeButton === "logout" ? (
          <ActivityIndicator color="#fff" size="large" />
        ) : (
          <Text style={globalFontStyle.loginButtonText}>Logout</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const { width } = Dimensions.get("window");
const H_PADDING = 16;
const BOX_GAP = 12;
const BOX_COLS = 3;
const BOX_SIZE = (width - H_PADDING * 2 - BOX_GAP * (BOX_COLS - 1)) / BOX_COLS;
const isSmallScreen = width < 375;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: H_PADDING,
    paddingTop: 50,
    paddingBottom: 40,
  },
  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  appLogo: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
  iconRow: {
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  iconImage: {
    width: 24,
    height: 24,
    tintColor: "#1C1C1E",
  },
  userCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    elevation: 1,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  userName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1C1C1E",
    fontFamily: "System",
  },
  userRole: {
    fontSize: 14,
    color: "#6E6E73",
    marginTop: 2,
    fontFamily: "System",
  },
  actionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: BOX_GAP,
  },
  actionButton: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    // padding: 12,
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    elevation: 1,
    borderWidth: 1,
    // borderColor: "transparent",
  },
  gateInButton: {},
  gateOutButton: {},
  activeButton: {
    borderColor: "#007AFF",
    borderWidth: 2,
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
  },
  buttonIcon: {
    width: 32,
    height: 32,
    marginBottom: 8,
    // tintColor: "#007AFF",
  },
  buttonText: {
    color: "#1C1C1E",
    fontSize: isSmallScreen ? 13 : 14,
    fontWeight: "600",
    textAlign: "center",
    fontFamily: "System",
    lineHeight: 18, //
  },
  logoutButton: {
    // backgroundColor: "#5063BF",
    // borderRadius: 25,
    // height: 53,
    // paddingVertical: 14,
    // paddingHorizontal: 16,
    // flexDirection: "row",
    // alignItems: "center",
    // justifyContent: "center",
    marginTop: 25,
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    // elevation: 3,
    // borderWidth: 1,
    // borderColor: "transparent",
  },
  activeLogoutButton: {
    borderColor: "#007AFF",
    borderWidth: 2,
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
  },
  logoutIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    tintColor: "#FFFFFF",
  },
  logoutText: {
    // textAlign: "center",
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "System",
  },
});

export default Home;
