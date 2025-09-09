import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, Dimensions, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AuthScreen = ({ onNavigateToInstitutionRegister, onNavigateToSMERegister, onNavigateToLogin, onBackToHome }) => {
  const { width } = Dimensions.get('window');
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const isSmallScreen = width < 360;
  const logoSize = isSmallScreen ? 48 : 64;
  const titleSize = isSmallScreen ? 'text-2xl' : 'text-3xl';
  
  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar 
        barStyle={isDark ? "light-content" : "dark-content"} 
        backgroundColor={isDark ? "#111827" : "#f9fafb"} 
      />
      
      {/* Header */}
      <View className="px-4 py-3">
        <TouchableOpacity 
          onPress={onBackToHome}
          className="flex-row items-center mb-4"
        >
          <Text className={`text-lg mr-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>←</Text>
          <Text className={`text-sm font-medium ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>
      
      <View className="flex-1 justify-center items-center px-4">
        {/* Hero Section */}
        <View className="items-center mb-8">
          <View 
            className="bg-blue-600 rounded-2xl items-center justify-center mb-4 shadow-lg"
            style={{ width: logoSize, height: logoSize }}
          >
            <Text className="text-white font-bold" style={{ fontSize: logoSize * 0.5 }}>
              M
            </Text>
          </View>
          <Text className={`${titleSize} font-bold text-center mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Join MeetsApp
          </Text>
          <Text className={`text-sm text-center leading-relaxed max-w-sm ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Choose your role to get started
          </Text>
        </View>
        
        {/* Registration Options */}
        <View className="w-full max-w-sm px-4">
          <TouchableOpacity 
            className="bg-blue-600 px-5 py-4 rounded-xl shadow-lg active:scale-95 mb-3"
            onPress={onNavigateToInstitutionRegister}
          >
            <Text className="text-white text-base font-semibold text-center">
              Register as Institution
            </Text>
            <Text className="text-blue-100 text-xs text-center mt-1">
              School, College, University
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="bg-green-600 px-5 py-4 rounded-xl shadow-lg active:scale-95 mb-3"
            onPress={onNavigateToSMERegister}
          >
            <Text className="text-white text-base font-semibold text-center">
              Register as Expert (SME)
            </Text>
            <Text className="text-green-100 text-xs text-center mt-1">
              Subject Matter Expert
            </Text>
          </TouchableOpacity>
          
          <View className="items-center my-4">
            <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Already have an account?
            </Text>
          </View>
          
          <TouchableOpacity 
            className={`px-5 py-4 rounded-xl shadow-lg active:scale-95 ${
              isDark 
                ? 'border-2 border-blue-500 bg-gray-800' 
                : 'border-2 border-blue-600 bg-white'
            }`}
            onPress={onNavigateToLogin}
          >
            <Text className={`text-base font-semibold text-center ${
              isDark ? 'text-blue-400' : 'text-blue-600'
            }`}>
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AuthScreen;
