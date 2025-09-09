import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  TextInput, 
  ScrollView, 
  Alert,
  ActivityIndicator,
  useColorScheme
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { smeRegister } from '../api/auth';

const SMERegisterScreen = ({ onBackToAuth, onRegistrationSuccess }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    expertise: [],
    qualifications: []
  });
  const [expertiseInput, setExpertiseInput] = useState('');
  const [qualificationInput, setQualificationInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addExpertise = () => {
    if (expertiseInput.trim()) {
      setFormData(prev => ({
        ...prev,
        expertise: [...prev.expertise, expertiseInput.trim()]
      }));
      setExpertiseInput('');
    }
  };

  const removeExpertise = (index) => {
    setFormData(prev => ({
      ...prev,
      expertise: prev.expertise.filter((_, i) => i !== index)
    }));
  };

  const addQualification = () => {
    if (qualificationInput.trim()) {
      setFormData(prev => ({
        ...prev,
        qualifications: [...prev.qualifications, qualificationInput.trim()]
      }));
      setQualificationInput('');
    }
  };

  const removeQualification = (index) => {
    setFormData(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter((_, i) => i !== index)
    }));
  };

  const handleRegister = async () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword ||
        formData.expertise.length === 0 || formData.qualifications.length === 0) {
      Alert.alert('Error', 'Please fill all required fields and add at least one expertise and qualification');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const response = await smeRegister(formData);
      console.log('Registration successful:', response.data);
      Alert.alert(
        'Success', 
        'SME registration successful!', 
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
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-green-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#f0fdf4'} />
      
      {/* Header */}
      <View className="px-6 py-4">
        <TouchableOpacity 
          onPress={onBackToAuth}
          className="flex-row items-center mb-6"
        >
          <Text className="text-green-600 dark:text-green-400 text-lg mr-2">←</Text>
          <Text className="text-green-600 dark:text-green-400 text-base font-medium">Back</Text>
        </TouchableOpacity>
        
        <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          SME Volunteer Registration
        </Text>
        <Text className="text-gray-600 dark:text-gray-400">
          Join as a Subject Matter Expert
        </Text>
      </View>

      <ScrollView className="flex-1 px-6">
        {/* Unified Form Container */}
        <View className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md space-y-6 pb-8">
          {/* Name */}
          <View>
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">Full Name *</Text>
            <TextInput
              className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-xl"
              placeholder="Enter your full name"
              placeholderTextColor="#9ca3af"
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
            />
          </View>

          {/* Email */}
          <View>
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">Email Address *</Text>
            <TextInput
              className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-xl"
              placeholder="Enter email address"
              placeholderTextColor="#9ca3af"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password */}
          <View>
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">Password *</Text>
            <TextInput
              className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-xl"
              placeholder="Enter password"
              placeholderTextColor="#9ca3af"
              value={formData.password}
              onChangeText={(value) => handleInputChange('password', value)}
              secureTextEntry
            />
          </View>
          {/* Confirm Password */}
          <View>
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">Confirm Password *</Text>
            <TextInput
              className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-xl"
              placeholder="Confirm password"
              placeholderTextColor="#9ca3af"
              value={formData.confirmPassword}
              onChangeText={(value) => handleInputChange('confirmPassword', value)}
              secureTextEntry
            />
          </View>

          {/* Expertise */}
          <View>
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">Areas of Expertise *</Text>
            <View className="flex-row space-x-2 mb-2">
              <TextInput
                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-xl"
                placeholder="e.g., Career Guidance, Soft Skills"
                placeholderTextColor="#9ca3af"
                value={expertiseInput}
                onChangeText={setExpertiseInput}
              />
              <TouchableOpacity 
                className="bg-green-600 px-4 py-4 rounded-xl"
                onPress={addExpertise}
              >
                <Text className="text-white font-semibold">Add</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row flex-wrap">
              {formData.expertise.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  className="bg-green-100 dark:bg-green-900 px-3 py-2 rounded-full mr-2 mb-2 flex-row items-center"
                  onPress={() => removeExpertise(index)}
                >
                  <Text className="text-green-800 dark:text-green-200 mr-1">{item}</Text>
                  <Text className="text-green-600 dark:text-green-400">×</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Qualifications */}
          <View>
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">Qualifications *</Text>
            <View className="flex-row space-x-2 mb-2">
              <TextInput
                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-xl"
                placeholder="e.g., MBA, 10 years experience"
                placeholderTextColor="#9ca3af"
                value={qualificationInput}
                onChangeText={setQualificationInput}
              />
              <TouchableOpacity 
                className="bg-green-600 px-4 py-4 rounded-xl"
                onPress={addQualification}
              >
                <Text className="text-white font-semibold">Add</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row flex-wrap">
              {formData.qualifications.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  className="bg-green-100 dark:bg-green-900 px-3 py-2 rounded-full mr-2 mb-2 flex-row items-center"
                  onPress={() => removeQualification(index)}
                >
                  <Text className="text-green-800 dark:text-green-200 mr-1">{item}</Text>
                  <Text className="text-green-600 dark:text-green-400">×</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Register Button */}
          <TouchableOpacity 
            className={`bg-green-600 px-6 py-4 rounded-xl shadow-lg active:scale-95 mt-6 ${loading ? 'opacity-50' : ''}`}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-lg font-semibold text-center">
                Register as SME
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SMERegisterScreen;
