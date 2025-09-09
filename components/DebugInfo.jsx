import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { BASE_URL } from "@env";
import { testNetworkConnection } from '../utils/networkTest';
import { AuthStorage } from '../utils/authStorage';

const DebugInfo = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [networkTest, setNetworkTest] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [authInfo, setAuthInfo] = useState({});

  useEffect(() => {
    console.log('=== DEBUG INFO ===');
    console.log('BASE_URL from env:', BASE_URL);
    console.log('typeof BASE_URL:', typeof BASE_URL);
    console.log('BASE_URL defined:', BASE_URL !== undefined);
    
    // Check auth status
    const token = AuthStorage.getToken();
    const user = AuthStorage.getUser();
    const isAuth = AuthStorage.isAuthenticated();
    
    setAuthInfo({ token, user, isAuth });
    console.log('Auth Status:', { hasToken: !!token, user: user?.name, isAuth });
    console.log('==================');
  }, []);

  const handleNetworkTest = async () => {
    setIsLoading(true);
    try {
      const result = await testNetworkConnection();
      setNetworkTest(result);
    } catch (error) {
      setNetworkTest({ success: false, error: error.message });
    }
    setIsLoading(false);
  };

  return (
    <View className={`p-5 m-2.5 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
      <Text className={`font-bold mb-2.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>Debug Info:</Text>
      <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>BASE_URL: {BASE_URL || 'UNDEFINED'}</Text>
      <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Type: {typeof BASE_URL}</Text>
      
      <Text className={`font-bold mt-2.5 mb-1.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>Auth Status:</Text>
      <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Authenticated: {authInfo.isAuth ? 'YES' : 'NO'}</Text>
      <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>User: {authInfo.user?.name || 'None'}</Text>
      <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Token: {authInfo.token ? authInfo.token.substring(0, 20) + '...' : 'None'}</Text>
      
      <TouchableOpacity 
        className={`p-2.5 mt-2.5 rounded-lg shadow-sm active:scale-95 ${isLoading ? 'opacity-50' : ''}`}
        style={{ backgroundColor: '#007bff' }}
        onPress={handleNetworkTest}
        disabled={isLoading}
      >
        <Text className="text-white text-center">
          {isLoading ? 'Testing...' : 'Test Network'}
        </Text>
      </TouchableOpacity>
      
      {networkTest && (
        <View className={`mt-2.5 p-2.5 rounded-lg ${networkTest.success ? (isDark ? 'bg-green-900' : 'bg-green-100') : (isDark ? 'bg-red-900' : 'bg-red-100')}`}>
          <Text className={`font-bold ${networkTest.success ? (isDark ? 'text-green-200' : 'text-green-800') : (isDark ? 'text-red-200' : 'text-red-800')}`}>
            Network Test: {networkTest.success ? 'SUCCESS' : 'FAILED'}
          </Text>
          {networkTest.success && (
            <>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Method: {networkTest.method}</Text>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Data: {JSON.stringify(networkTest.data)}</Text>
            </>
          )}
          {!networkTest.success && (
            <>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Fetch Error: {networkTest.fetchError}</Text>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Axios Error: {networkTest.axiosError}</Text>
              <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>General Error: {networkTest.error}</Text>
            </>
          )}
        </View>
      )}
    </View>
  );
};

export default DebugInfo;
