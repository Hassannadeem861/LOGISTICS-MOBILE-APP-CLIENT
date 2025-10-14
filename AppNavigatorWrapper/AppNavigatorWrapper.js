import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from "../Redex/UserSlice";
import { ActivityIndicator, View } from "react-native";
import AppNavigator from '../Navigation/AppNavigator';

const RestoreUser = () => {
  const dispatch = useDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const restoreUser = async () => {
      try {
        const storedData = await AsyncStorage.getItem("user");
        // console.log("storedData: ", storedData);
        
        if (storedData) {
          const parsed = JSON.parse(storedData);
          dispatch(login(parsed)); // parsed = { name, email, role, token }
        }
      } catch (error) {
        console.log("❌ Error restoring user from storage:", error.message);
      } finally {
        setIsReady(true);
      }
    };

    restoreUser();
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return <AppNavigator />;
};

export default RestoreUser;
