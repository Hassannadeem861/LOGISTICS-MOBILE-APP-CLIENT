import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
  isSmallScreen,
} from "react-native";

import ToastAlert from "../Components/ToastAlert.jsx";
import { showToast } from "../Components/showToast.jsx";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Api from "../Utils/Api.js";
import { useDispatch } from "react-redux";
import { login } from "../Redex/UserSlice.js";
import User from "../Utils/Users.js";
// import {router} from "expo-router"

const LoginScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await Api.post(`/api/login`, { email, password });
      // console.log("Login response: ", response.data);

      if (response?.data) {
        const userData = response.data;

        dispatch(
          login({
            name: userData.name,
            email: userData.email,
            role: userData.role,
            token: userData.access_token,
          })
        );

          router.replace("/AdminHome");


        showToast("success", "Login success", "Login successfully");
        setPassword("");
        setEmail("");
      }
    } catch (error) {
      showToast(
        "error",
        "Login field",
        error.response?.data.message || "Internal server error"
      );
    } finally {
      setLoading(false);
    }
  };

  // const handleSubmit = async () => {
  //   try {
  //     const userData = User.find(
  //       (user) => user.email === email && user.password === password
  //     );
  //     // console.log("userData: ", userData);

  //     if (userData) {
  //       showToast("success", "Login success", "Login successfully");
  //       navigation.replace("AdminHome");
  //     }
  //   } catch (error) {
  //     console.log("Login field error: ", error.message);
  //   }
  // };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log in</Text>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#878787"
        />
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholderTextColor="#878787"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Text>{showPassword ? "👁️" : "🙈"}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.forgotPassword} onPress={() => {}}>
          <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
        </TouchableOpacity>

        {/* Login btn */}
        <TouchableOpacity style={styles.loginButton} onPress={handleSubmit}>
          {loading ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>Log In</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const { width } = Dimensions.get("window");
const isSmallScreen1 = width < 375;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: isSmallScreen1 ? 20 : 30,
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontFamily: "System",
    fontSize: isSmallScreen1 ? 28 : 35,
    fontWeight: "900",
    color: "#1E1E1E",
    textAlign: "left",
    marginBottom: isSmallScreen1 ? 30 : 40,
  },
  form: {
    gap: isSmallScreen1 ? 15 : 20,
  },
  input: {
    fontFamily: "System",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    fontSize: isSmallScreen1 ? 14 : 16,
    color: "#2c3e50",
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  eyeIcon: {
    paddingHorizontal: 10,
  },
  forgotPassword: {
    alignSelf: "flex-end",
  },
  forgotPasswordText: {
    fontFamily: "System",
    color: "#5063BF",
    fontSize: isSmallScreen1 ? 13 : 15,
    fontWeight: "500",
  },
  loginButton: {
    backgroundColor: "#5063BF",
    borderRadius: isSmallScreen1 ? 20 : 25,
    height: isSmallScreen1 ? 45 : 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: isSmallScreen1 ? 10 : 20,
  },
  loginButtonText: {
    fontFamily: "System",
    color: "#fff",
    fontSize: isSmallScreen1 ? 16 : 20,
    fontWeight: "600",
  },
});

export default LoginScreen;
