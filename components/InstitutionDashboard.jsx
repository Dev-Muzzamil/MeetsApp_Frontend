import React, { useState, useEffect, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { View, Text, TouchableOpacity, StatusBar, ActivityIndicator, BackHandler, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllEvents, getEvent, deleteEvent } from '../api/events';
import { getInstitutionInterests, reviewInterest } from '../api/smeInterest';
import EventsList from './eventsList';
import CreateEventScreen from './CreateEventScreen';
import EventDetailScreen from './EventDetailScreen';


const InstitutionDashboard = ({ user, onBackToHome, navigation }) => {
  // All hooks must be called unconditionally at the top
  const [currentView, setCurrentView] = useState('dashboard');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [smeInterests, setSmeInterests] = useState([]);
  const [interestsLoading, setInterestsLoading] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Back button handling
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (currentView === 'createEvent') {
        handleBackFromCreateEvent();
        return true;
      } else if (currentView === 'interests') {
        handleBackFromInterests();
        return true;
      } else if (currentView === 'dashboard') {
        onBackToHome();
        return true;
      }
      return false;
    });
    return () => backHandler.remove();
  }, [currentView, onBackToHome]);

  // Consistent back handlers
  const handleBackFromCreateEvent = () => {
    setCurrentView('dashboard');
  };
  const handleBackFromInterests = () => {
    setCurrentView('dashboard');
  };

  // Fetch institution events
  const fetchInstitutionEvents = useCallback(async () => {
    if (!user?._id) {
      setEvents([]);
      return;
    }
    setLoading(true);
    try {
      const response = await getAllEvents(user._id);
      const eventsArray = Array.isArray(response) ? response : [];
      setEvents(eventsArray);
    } catch (error) {
      console.error('❌ Error fetching events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  // Fetch SME interests
  const fetchSMEInterests = useCallback(async () => {
    setInterestsLoading(true);
    try {
      const response = await getInstitutionInterests();
      setSmeInterests(response.data || []);
    } catch (error) {
      console.error('Error fetching SME interests:', error);
      Alert.alert('Error', 'Failed to load applications');
    } finally {
      setInterestsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?._id) {
      fetchInstitutionEvents();
      fetchSMEInterests();
    }
  }, [user, fetchInstitutionEvents, fetchSMEInterests]);

  const handleEventCreated = () => {
    setCurrentView('dashboard');
    fetchInstitutionEvents();
  };

  const handleEventPress = async (event) => {
    // Fetch full event details with populated institution info
    try {
      setLoading(true);
      const fullEvent = await getEvent(user._id, event._id);
      navigation.navigate('EventDetail', { event: fullEvent });
    } catch (error) {
      Alert.alert('Error', 'Failed to load event details');
    } finally {
      setLoading(false);
    }
  };

  const handleEditEvent = () => {
    Alert.alert('Edit Event', 'Edit functionality will be implemented soon');
  };

  const handleReviewInterest = async (interestId, action, message = '') => {
    try {
      await reviewInterest(interestId, action, message);
      Alert.alert('Success', `Application ${action}d successfully`);
      fetchSMEInterests(); // Refresh the list
    } catch (error) {
      console.error('Error reviewing interest:', error);
      Alert.alert('Error', error.response?.data?.message || 'Failed to review application');
    }
  };

  // Now, all returns can be conditional
  if (!user) {
    return (
      <SafeAreaView className="flex-1 bg-blue-50 dark:bg-gray-900 justify-center items-center">
        <Text className="text-gray-600 dark:text-gray-300 text-lg">Loading user data...</Text>
      </SafeAreaView>
    );
  }

  if (currentView === 'createEvent') {
    return (
      <CreateEventScreen
        institutionId={user._id}
        onBackToDashboard={handleBackFromCreateEvent}
        onEventCreated={handleEventCreated}
      />
    );
  }

  if (currentView === 'interests') {
    return (
      <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#eff6ff'} />

        <View className={`m-4 flex-1 ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg`}>
          {/* Header */}
          <View className="flex-row items-center mb-6">
            <TouchableOpacity
              onPress={handleBackFromInterests}
              className="flex-row items-center mr-4"
            >
              <Text className={`${isDark ? 'text-blue-400' : 'text-blue-600'} text-lg mr-2`}>←</Text>
              <Text className={`${isDark ? 'text-blue-400' : 'text-blue-600'} text-base font-medium`}>Back</Text>
            </TouchableOpacity>
            <View className="flex-1">
              <Text className={`text-2xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                SME Applications
              </Text>
            </View>
          </View>

          {/* Applications List */}
          {interestsLoading ? (
            <View className="flex-1 justify-center items-center">
              <ActivityIndicator size="large" color="#2563eb" />
              <Text className={`mt-4 text-base font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Loading applications...
              </Text>
            </View>
          ) : smeInterests.length === 0 ? (
            <View className="flex-1 justify-center items-center">
              <Text className="text-6xl mb-4">📋</Text>
              <Text className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>No Applications</Text>
              <Text className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                No SME applications received yet. Applications will appear here when SMEs express interest in your events.
              </Text>
            </View>
          ) : (
            <View className="flex-1">
              {smeInterests.map(interest => (
                <View key={interest._id} className={`rounded-xl p-4 mb-4 ${isDark ? 'bg-gray-700 border border-gray-600' : 'bg-gray-50 border border-gray-200'}`}>
                  <View className="flex-row justify-between items-start mb-3">
                    <View className="flex-1">
                      <TouchableOpacity onPress={() => navigation.navigate('EventDetail', { event: interest.event })}>
                        <Text className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {interest.event?.title}
                        </Text>
                      </TouchableOpacity>
                      <Text className="text-green-400 font-medium">{interest.event?.topic}</Text>
                    </View>
                    <View className={`px-3 py-1 rounded-full ${
                      interest.status === 'approved' ? 'bg-green-100' :
                      interest.status === 'rejected' ? 'bg-red-100' :
                      interest.status === 'on_hold' ? 'bg-yellow-100' : 'bg-yellow-100'
                    }`}>
                      <Text className={`text-xs font-medium ${
                        interest.status === 'approved' ? 'text-green-800' :
                        interest.status === 'rejected' ? 'text-red-800' :
                        interest.status === 'on_hold' ? 'text-orange-800' : 'text-yellow-800'
                      }`}>
                        {interest.status === 'on_hold' ? 'On Hold' : interest.status.charAt(0).toUpperCase() + interest.status.slice(1)}
                      </Text>
                    </View>
                  </View>

                  <View className="space-y-2 mb-4">
                    <View className="flex-row items-center">
                      <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>SME:</Text>
                      <Text className={`font-medium flex-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {interest.sme?.name}
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Expertise:</Text>
                      <Text className={`flex-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                        {interest.sme?.expertise?.join(', ')}
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Applied:</Text>
                      <Text className={isDark ? 'text-gray-200' : 'text-gray-900'}>
                        {new Date(interest.appliedAt).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>

                  {interest.message && (
                    <View className={`p-3 rounded-lg mb-4 ${isDark ? 'bg-gray-600' : 'bg-gray-100'}`}>
                      <Text className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        <Text className="font-medium">Message: </Text>
                        {interest.message}
                      </Text>
                    </View>
                  )}

                  {interest.status === 'pending' && (
                    <View className="space-y-3">
                      <TouchableOpacity
                        className="w-full bg-green-600 px-4 py-3 rounded-xl active:scale-95"
                        onPress={() => {
                          Alert.alert(
                            'Approve Application',
                            `Approve ${interest.sme?.name} for ${interest.event?.title}?`,
                            [
                              { text: 'Cancel', style: 'cancel' },
                              {
                                text: 'Approve',
                                onPress: () => handleReviewInterest(interest._id, 'approve')
                              }
                            ]
                          );
                        }}
                      >
                        <Text className="text-white font-semibold text-center">Approve</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        className="w-full bg-orange-600 px-4 py-3 rounded-xl active:scale-95"
                        onPress={() => {
                          Alert.prompt(
                            'Put On Hold',
                            `Add a custom message for ${interest.sme?.name} (optional):`,
                            [
                              { text: 'Cancel', style: 'cancel' },
                              {
                                text: 'Put On Hold',
                                onPress: (message) => handleReviewInterest(interest._id, 'on_hold', message || '')
                              }
                            ],
                            'plain-text',
                            '',
                            'default'
                          );
                        }}
                      >
                        <Text className="text-white font-semibold text-center">Put On Hold</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        className={`w-full border border-red-600 px-4 py-3 rounded-xl active:scale-95 ${isDark ? 'bg-gray-700' : 'bg-white'}`}
                        onPress={() => {
                          Alert.prompt(
                            'Reject Application',
                            `Add a custom message for ${interest.sme?.name} (optional):`,
                            [
                              { text: 'Cancel', style: 'cancel' },
                              {
                                text: 'Reject',
                                onPress: (message) => handleReviewInterest(interest._id, 'reject', message || '')
                              }
                            ],
                            'plain-text',
                            '',
                            'default'
                          );
                        }}
                      >
                        <Text className={`font-semibold text-center ${isDark ? 'text-red-400' : 'text-red-600'}`}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {interest.status !== 'pending' && (
                    <View className={`p-3 rounded-lg ${
                      interest.status === 'approved' ? (isDark ? 'bg-green-900' : 'bg-green-50') :
                      interest.status === 'on_hold' ? (isDark ? 'bg-orange-900' : 'bg-orange-50') : (isDark ? 'bg-red-900' : 'bg-red-50')
                    }`}>
                      <Text className={`text-sm font-medium ${
                        interest.status === 'approved' ? (isDark ? 'text-green-200' : 'text-green-800') :
                        interest.status === 'on_hold' ? (isDark ? 'text-orange-200' : 'text-orange-800') : (isDark ? 'text-red-200' : 'text-red-800')
                      }`}>
                        {interest.status === 'approved' ? 'Approved' :
                         interest.status === 'on_hold' ? 'On Hold' : 'Rejected'}
                        {interest.reviewedAt && ` on ${new Date(interest.reviewedAt).toLocaleDateString()}`}
                      </Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#eff6ff'} />

      {/* Wrapper box (applies to both light & dark) */}
      <View className={`m-4 flex-1 ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg`}>
        {/* Header (Back button removed) */}

        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-blue-600 rounded-full items-center justify-center mb-4 shadow-lg">
            <Text className="text-2xl text-white font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || 'I'}
            </Text>
          </View>
          <Text className={`text-2xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {user?.name || 'Institution Dashboard'}
          </Text>
          <Text className={`text-center mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage your events and requests
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="space-y-3 mb-6">
          <View className="flex-row space-x-4">
            <TouchableOpacity 
              className="flex-1 bg-blue-600 px-4 py-3 rounded-xl shadow-lg active:scale-95"
              onPress={() => setCurrentView('createEvent')}
            >
              <Text className="text-white font-semibold text-center">Create Event</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className={`flex-1 border border-blue-600 px-4 py-3 rounded-xl active:scale-95 ${isDark ? 'bg-gray-700' : 'bg-white'}`}
              onPress={fetchInstitutionEvents}
            >
              <Text className={`font-semibold text-center ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Refresh</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            className={`w-full border border-green-600 px-4 py-3 rounded-xl active:scale-95 ${isDark ? 'bg-gray-700' : 'bg-white'}`}
            onPress={() => setCurrentView('interests')}
          >
            <Text className={`font-semibold text-center ${isDark ? 'text-green-400' : 'text-green-600'}`}>
              Review SME Applications ({smeInterests.filter(i => i.status === 'pending').length} pending)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Events List */}
        <Text className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Your Events</Text>
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#2563eb" />
            <Text className={`mt-4 text-base font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Loading events...
            </Text>
          </View>
        ) : (events && events.length === 0) ? (
          <View className="flex-1 justify-center items-center">
            <Text className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>No Events Yet</Text>
            <Text className={`text-center mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Create your first event to start connecting with SME volunteers
            </Text>
            <TouchableOpacity 
              className="bg-blue-600 px-6 py-3 rounded-xl"
              onPress={() => setCurrentView('createEvent')}
            >
              <Text className="text-white font-semibold">Create First Event</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <EventsList 
            events={events} 
            institutionName={user?.name}
            showInstitutionInfo={false}
            onEventPress={handleEventPress}
            onBack={null}
            isDark={isDark}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default InstitutionDashboard;
