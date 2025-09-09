import React, { useState, useEffect } from 'react';
import { SafeAreaView, ActivityIndicator, View, useColorScheme } from 'react-native';
import LoginScreen from './LoginScreen';
import SMEDashboard from './SMEDashboard';
import { getSMEId, getSMEProfile, clearAllSMEData } from '../utils/smeStorage';

const SMEApp = (props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isAuthenticated, setIsAuthenticated] = useState(!!props.user);
  const [isLoading, setIsLoading] = useState(!props.user);
  const [user, setUser] = useState(props.user || null);


  useEffect(() => {
    if (!props.user) {
      checkAuthStatus();
    }
  }, [props.user]);

  const checkAuthStatus = async () => {
    try {
      const smeId = await getSMEId();
      if (smeId) {
        const profile = await getSMEProfile();
        setUser(profile);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSuccess = async (profile) => {
    setUser(profile);
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    await clearAllSMEData();
    setUser(null);
    setIsAuthenticated(false);
  };


  if (isLoading) {
    return (
      <SafeAreaView className={`flex-1 justify-center items-center ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </SafeAreaView>
    );
  }


  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return <SMEDashboard user={user} onLogout={handleLogout} navigation={props.navigation} />;
};

export default SMEApp;
