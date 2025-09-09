import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  TextInput, 
  Alert,
  ActivityIndicator,
  Dimensions,
  useColorScheme
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { institutionLogin, smeLogin } from '../api/auth';
import { AuthStorage } from '../utils/authStorage';

const LoginScreen = ({ onBackToAuth, onLoginSuccess }) => {
  const { width } = Dimensions.get('window');
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const isSmallScreen = width < 360;

  // State variables
  const [userType, setUserType] = useState('institution');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle login button press - MOVED INSIDE COMPONENT
  const handleLogin = async () => {
    // Input validation
    if (!formData.email || !formData.password) {
      Alert.alert('Validation Error', 'Please enter both email and password');
      return;
    }

    if (!formData.email.includes('@')) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      let response;
      if (userType === 'institution') {
        response = await institutionLogin({ email: formData.email, password: formData.password });
      } else {
        response = await smeLogin({ email: formData.email, password: formData.password });
      }
      
      console.log('Login API response:', response);
      
      // The backend returns user info and token in response.data
      const data = response?.data || response;
      console.log('Parsed login data:', data);
      
      if (data && data.token) {
        AuthStorage.setAuth(data.token, data);
        onLoginSuccess && onLoginSuccess(data, userType);
      } else {
        Alert.alert('Login Failed', data?.message || 'Invalid credentials');
        console.log('Login failed, data:', data);
      }
    } catch (error) {
      // Enhanced error logging
      console.log('Full error object:', JSON.stringify(error, null, 2));
      console.log('Error response:', error?.response?.data);
      console.log('Error status:', error?.response?.status);
      
      const errorMessage = error?.response?.data?.message || error?.message || 'Something went wrong';
      Alert.alert('Login Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#f9fafb'} />
      
      {/* Header */}
      <View className="px-6 py-4">
        <TouchableOpacity 
          onPress={onBackToAuth}
          className="flex-row items-center mb-6"
        >
          <Text className={`${isDark ? 'text-blue-400' : 'text-gray-600'} text-lg mr-2`}>←</Text>
          <Text className={`${isDark ? 'text-blue-400' : 'text-gray-600'} text-base font-medium`}>Back</Text>
        </TouchableOpacity>
        <Text className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Welcome Back</Text>
        <Text className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Sign in to your account</Text>
      </View>

      <View className="flex-1 justify-center px-6">
        {/* User Type Selection */}
        <View className="mb-6">
          <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-3`}>Login as:</Text>
          <View className="flex-row space-x-3">
            <TouchableOpacity 
              className={`flex-1 py-3 px-4 rounded-xl border-2 ${
                userType === 'institution' 
                  ? (isDark ? 'bg-blue-900 border-blue-400' : 'bg-blue-50 border-blue-500')
                  : (isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200')
              }`}
              onPress={() => setUserType('institution')}
            >
              <Text className={`text-center font-medium ${
                userType === 'institution' ? (isDark ? 'text-blue-200' : 'text-blue-700') : (isDark ? 'text-gray-200' : 'text-gray-700')
              }`}>
                Institution
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className={`flex-1 py-3 px-4 rounded-xl border-2 ${
                userType === 'sme' 
                  ? (isDark ? 'bg-green-900 border-green-400' : 'bg-green-50 border-green-500')
                  : (isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200')
              }`}
              onPress={() => setUserType('sme')}
            >
              <Text className={`text-center font-medium ${
                userType === 'sme' ? (isDark ? 'text-green-200' : 'text-green-700') : (isDark ? 'text-gray-200' : 'text-gray-700')
              }`}>
                SME Volunteer
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Form */}
        <View className="space-y-4 mb-8">
          {/* Email */}
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Email Address</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'} p-4 rounded-xl border`}
              placeholder="Enter your email"
              placeholderTextColor={isDark ? '#aaa' : '#888'}
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Password */}
          <View>
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-medium mb-2`}>Password</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'} p-4 rounded-xl border`}
              placeholder="Enter your password"
              placeholderTextColor={isDark ? '#aaa' : '#888'}
              value={formData.password}
              onChangeText={(value) => handleInputChange('password', value)}
              secureTextEntry
            />
          </View>
        </View>

        {/* Login Button */}
        <TouchableOpacity 
          className={`${
            userType === 'institution' ? 'bg-blue-600' : 'bg-green-600'
          } px-6 py-4 rounded-xl shadow-lg active:scale-95 ${loading ? 'opacity-50' : ''}`}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-lg font-semibold text-center">
              Login
            </Text>
          )}
        </TouchableOpacity>

        {/* Optional: Forgot Password Link */}
        <TouchableOpacity className="mt-4">
          <Text className={`text-center ${isDark ? 'text-blue-400' : 'text-blue-600'} font-medium`}>
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
