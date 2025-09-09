import 'react-native-gesture-handler';
import './global.css';
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, StatusBar, Dimensions, useColorScheme } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import Dashboard from "./components/dashboard";
import AuthScreen from "./components/AuthScreen";
// import Dashboard from "./components/dashboard";
import InstitutionRegisterScreen from "./components/InstitutionRegisterScreen";
import SMERegisterScreen from "./components/SMERegisterScreen";
import LoginScreen from "./components/LoginScreen";
import InstitutionDashboard from "./components/InstitutionDashboard";
import SMEDashboard from "./components/SMEDashboard";
import SMEApp from "./components/SMEApp";
import EventDetailScreen from "./components/EventDetailScreen";
import { AuthStorage } from "./utils/authStorage";

// React Navigation imports
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';


const Stack = createStackNavigator();


export default function App() {
  const [user, setUser] = useState(null);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleLoginSuccess = (userData, type, navigation) => {
    setUser(userData);
    if (type === 'institution') {
      navigation.replace('InstitutionDashboard');
    } else {
      navigation.replace('SMEDashboard');
    }
  };

  const handleLogout = (navigation) => {
    AuthStorage.clearAuth();
    setUser(null);
    navigation.replace('Home');
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home">
          {props => (
            <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
              <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#f9fafb'} />
              <View className="flex-1 px-6 py-8 items-center justify-center">
                {/* Logo */}
                <View className={`mb-8 rounded-full items-center justify-center shadow-lg elevation-4 ${isDark ? 'bg-blue-700' : 'bg-blue-600'}`} style={{ width: 96, height: 96 }}>
                  <Text className="text-white font-extrabold" style={{ fontSize: 54, lineHeight: 96, textAlign: 'center' }}>M</Text>
                </View>
                <Text className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>MeetsApp</Text>
                <Text className={`text-base text-center mb-10 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Connect institutions with subject matter experts for knowledge sharing sessions</Text>
                <TouchableOpacity className="bg-blue-600 px-6 py-4 rounded-xl mb-4 w-full max-w-xs" onPress={() => props.navigation.navigate('Auth')}>
                  <Text className="text-white text-base font-semibold text-center">Login / Register</Text>
                </TouchableOpacity>
                <View style={{ height: 12 }} />
                {/*
                <TouchableOpacity className={`border-2 border-blue-600 ${isDark ? 'bg-gray-800' : 'bg-white'} px-6 py-4 rounded-xl w-full max-w-xs`} onPress={() => props.navigation.navigate('Dashboard')}>
                  <Text className={`text-base font-semibold text-center ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Browse Events</Text>
                </TouchableOpacity>
                */}
              </View>
            </SafeAreaView>
          )}
        </Stack.Screen>
        <Stack.Screen name="Auth">
          {props => (
            <AuthScreen
              onNavigateToInstitutionRegister={() => props.navigation.navigate('InstitutionRegister')}
              onNavigateToSMERegister={() => props.navigation.navigate('SMERegister')}
              onNavigateToLogin={() => props.navigation.navigate('Login')}
              onBackToHome={() => props.navigation.replace('Home')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="InstitutionRegister">
          {props => (
            <InstitutionRegisterScreen
              onBackToAuth={() => props.navigation.goBack()}
              onRegistrationSuccess={() => props.navigation.replace('Auth')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="SMERegister">
          {props => (
            <SMERegisterScreen
              onBackToAuth={() => props.navigation.goBack()}
              onRegistrationSuccess={() => props.navigation.replace('Auth')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Login">
          {props => (
            <LoginScreen
              onBackToAuth={() => props.navigation.goBack()}
              onLoginSuccess={(userData, type) => handleLoginSuccess(userData, type, props.navigation)}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Dashboard">
          {props => (
            <Dashboard onBackToHome={() => props.navigation.replace('Home')} />
          )}
        </Stack.Screen>
        <Stack.Screen name="SMEDashboard">
          {props => (
            <SMEApp user={user} navigation={props.navigation} />
          )}
        </Stack.Screen>
        <Stack.Screen name="InstitutionDashboard">
          {props => (
            <InstitutionDashboard user={user} onBackToHome={() => handleLogout(props.navigation)} navigation={props.navigation} />
          )}
        </Stack.Screen>
        <Stack.Screen name="EventDetail" component={EventDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
