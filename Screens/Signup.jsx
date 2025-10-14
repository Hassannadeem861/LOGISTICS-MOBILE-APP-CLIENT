import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import axios from 'axios';
import { ActivityIndicator } from "react-native";
import ToastAlert from "../Components/ToastAlert.jsx"
import { showToast } from "../Components/showToast.jsx"

const baseUrl = "http://192.168.100.6:8080"

const Signup = ({ navigation }) => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)


  // console.log("Local variable value name: ", name)
  // console.log("Local variable value email: ", email)
  // console.log("Local variable value password: ", password)
  // console.log("Local variable value confirmPassword: ", confirmPassword)

  const handleSubmit = async () => {
    // console.log("Submitting form...");

    if (confirmPassword !== password) {
      showToast("error", "Not correct", "Confirm password is not correct")
      return
    }

    setLoading(true)
    try {

      const response = await axios.post(`${baseUrl}/api/v1/register`, {
        name,
        email,
        password
      })
      console.log("response: ", response);

      if (response.status === 201) {
        showToast("success", "Signup success", "Register successfully")
         navigation.replace("login")
        setName("")
        setEmail("")
        setPassword("")
        setConfirmPassword("")
      }
    } catch (error) {
      // console.log("❌ API Error: ", error.response?.data || error.message);
      showToast("error", "Signup failed", error?.response?.data?.message || "Server error");

    } finally {
      setLoading(false)
    }
  }


  return (

    <View className="bg-[#FFFFFF] justify-start items-center pt-16 px-5">
      <Text className="text-center text-orange-500 text-4xl font-extrabold">Create Account</Text>
      <Text className="text-black text-lg font-bold mt-3">Create an account so you can explore of the</Text>
      <Text className="text-black text-lg font-bold mb-10">existing jobs</Text>

      {/* Full Name */}
      <TextInput
        placeholder='Name'
        value={name}
        onChangeText={setName}
        className="border rounded-md bg-[#FFF4F1] focus:border-orange-500 w-full h-16 p-3 mb-4"
      ></TextInput>

      {/* Email */}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        className="border rounded-md bg-[#FFF4F1] focus:border-orange-500 w-full h-16 p-3 mb-4"
      />

      {/* Password */}
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="border rounded-md bg-[#FFF4F1] focus:border-orange-500 w-full h-16 p-3 mb-4"
      />

      {/* Confirm Password */}
      <TextInput
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        className="border rounded-md bg-[#FFF4F1] focus:border-orange-500 w-full h-16 p-3 mb-4"
      />

      {/* Sign Up Button */}
      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        className="bg-orange-500 rounded-md w-full py-3"
      >
        {loading ? (
          <ActivityIndicator 
           />
        ) : (
          <Text className="text-white text-center text-xl font-bold" >Create Account</Text>
        )}

      </TouchableOpacity>

      {/* Already have account */}
      <Text className="mt-4 text-black text-lg font-bold">
        Already have an account? <Text className="text-blue-600" onPress={() => navigation.navigate("login")}>Login</Text>
      </Text>

      {/* Custom Toast component */}
      <ToastAlert />

    </View>


  )
}

export default Signup