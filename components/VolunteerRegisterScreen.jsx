import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar, TextInput, ScrollView, Alert, ActivityIndicator, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { volunteerRegister } from '../api/auth';

const VolunteerRegisterScreen = ({ onBackToAuth, onRegistrationSuccess }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.location) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const response = await volunteerRegister(formData);
      Alert.alert('Success', 'Volunteer registered successfully!', [{ text: 'OK', onPress: onRegistrationSuccess }]);
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#eff6ff'} />
      <View className="px-6 py-4">
        <TouchableOpacity onPress={onBackToAuth} className="flex-row items-center mb-6">
          <Text className={`${isDark ? 'text-blue-400' : 'text-blue-600'} text-lg mr-2`}>←</Text>
          <Text className={`${isDark ? 'text-blue-400' : 'text-blue-600'} text-base font-medium`}>Back</Text>
        </TouchableOpacity>
        <Text className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Volunteer Registration</Text>
        <Text className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Register as a volunteer</Text>
      </View>
      <ScrollView className="flex-1 px-6">
        <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-5 space-y-5 shadow-sm mb-8`}>
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Name *</Text>
            <TextInput 
              className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
              placeholder="Enter your name"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.name} 
              onChangeText={value => handleInputChange('name', value)} 
            />
          </View>
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Email *</Text>
            <TextInput 
              className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
              placeholder="Enter your email"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.email} 
              onChangeText={value => handleInputChange('email', value)} 
              keyboardType="email-address" 
              autoCapitalize="none" 
            />
          </View>
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Location *</Text>
            <TextInput 
              className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
              placeholder="Enter your location"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.location} 
              onChangeText={value => handleInputChange('location', value)} 
            />
          </View>
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Password *</Text>
            <TextInput 
              className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
              placeholder="Enter password"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.password} 
              onChangeText={value => handleInputChange('password', value)} 
              secureTextEntry 
            />
          </View>
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Confirm Password *</Text>
            <TextInput 
              className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
              placeholder="Confirm password"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.confirmPassword} 
              onChangeText={value => handleInputChange('confirmPassword', value)} 
              secureTextEntry 
            />
          </View>
          <TouchableOpacity 
            className={`bg-blue-600 px-6 py-4 rounded-xl shadow-lg active:scale-95 mt-6 ${loading ? 'opacity-50' : ''}`}
            onPress={handleRegister} 
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-lg font-semibold text-center">Register</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default VolunteerRegisterScreen;
