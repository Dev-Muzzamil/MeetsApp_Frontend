import React, { useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  TextInput, 
  ScrollView, 
  Alert,
  ActivityIndicator 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { institutionRegister } from '../api/auth';
import { AuthStorage } from '../utils/authStorage';
import { useColorScheme } from 'nativewind';

const InstitutionRegisterScreen = ({ onBackToAuth, onRegistrationSuccess }) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    type: '',
    description: ''
  });
  const typeOptions = [
    'NGO',
    'Degree College',
    'Intermediate',
    'School',
    'Training Institute'
  ];
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.location || !formData.type) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const response = await institutionRegister(formData);
      console.log('Registration successful:', response.data);
      
      const { token, ...userData } = response.data;
      AuthStorage.setAuth(token, userData);
      
      Alert.alert(
        'Success', 
        'Institution registered successfully!', 
        [{ text: 'OK', onPress: onRegistrationSuccess }]
      );
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-black' : 'bg-blue-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#000' : '#eff6ff'} />
      
      {/* Header */}
      <View className="px-6 py-4">
        <TouchableOpacity 
          onPress={onBackToAuth}
          className="flex-row items-center mb-6"
        >
          <Text className={`${isDark ? 'text-blue-400' : 'text-blue-600'} text-lg mr-2`}>←</Text>
          <Text className={`${isDark ? 'text-blue-400' : 'text-blue-600'} text-base font-medium`}>Back</Text>
        </TouchableOpacity>
        
        <Text className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Institution Registration
        </Text>
        <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Register your educational institution
        </Text>
      </View>

      <ScrollView className="flex-1 px-6">
        <View className="pb-8">
          {/* Form Container */}
          <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-5 space-y-5 shadow-sm`}>
            {/* Institution Name */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Institution Name *</Text>
              <TextInput
                className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
                placeholder="Enter institution name"
                placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
              />
            </View>

            {/* Email */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Email Address *</Text>
              <TextInput
                className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
                placeholder="Enter email address"
                placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Password *</Text>
              <TextInput
                className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
                placeholder="Enter password"
                placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry
              />
            </View>

            {/* Confirm Password */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Confirm Password *</Text>
              <TextInput
                className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
                placeholder="Confirm password"
                placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                value={formData.confirmPassword}
                onChangeText={(value) => handleInputChange('confirmPassword', value)}
                secureTextEntry
              />
            </View>

            {/* Location */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Location *</Text>
              <TextInput
                className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
                placeholder="Enter location (city, state)"
                placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                value={formData.location}
                onChangeText={(value) => handleInputChange('location', value)}
              />
            </View>

            {/* Type Dropdown */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Institution Type *</Text>
              <View className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} rounded-lg border`}>
                <Picker
                  selectedValue={formData.type}
                  onValueChange={(value) => handleInputChange('type', value)}
                  style={{ color: isDark ? '#fff' : '#000' }}
                >
                  <Picker.Item label="Select type" value="" />
                  {typeOptions.map(opt => (
                    <Picker.Item key={opt} label={opt} value={opt} />
                  ))}
                </Picker>
              </View>
            </View>

            {/* Description */}
            <View>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Description</Text>
              <TextInput
                className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border`}
                placeholder="Brief description of your institution"
                placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                value={formData.description}
                onChangeText={(value) => handleInputChange('description', value)}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Register Button */}
          <TouchableOpacity 
            className={`bg-blue-600 px-6 py-4 rounded-xl shadow-lg active:scale-95 mt-6 ${loading ? 'opacity-50' : ''}`}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-lg font-semibold text-center">
                Register Institution
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default InstitutionRegisterScreen;
