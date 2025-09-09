import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StatusBar, ActivityIndicator, Alert, ScrollView, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAvailableEvents } from '../api/sme';
import { createInterest, getSMEInterests } from '../api/smeInterest';

// Move EventCard outside of the component to avoid re-creation on every render
const EventCard = ({ event, onRegister, registering, isDark }) => (
  <View className={`rounded-xl p-4 mb-4 shadow-lg ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'}`}>
    <View className="flex-row justify-between items-start mb-3">
      <View className="flex-1">
        <Text className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{event.title}</Text>
        <Text className="text-green-400 font-medium">{event.topic}</Text>
      </View>
      <View className={isDark ? 'bg-blue-900 px-3 py-1 rounded-full' : 'bg-blue-100 px-3 py-1 rounded-full'}>
        <Text className={isDark ? 'text-blue-200 text-xs font-medium' : 'text-blue-800 text-xs font-medium'}>{event.status}</Text>
      </View>
    </View>

    {event.description && (
      <Text className={`mb-3 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} numberOfLines={2}>
        {event.description}
      </Text>
    )}

    <View className="space-y-2 mb-4">
      <View className="flex-row items-center">
        <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Institution:</Text>
        <Text className={`font-medium flex-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{event.institution?.name}</Text>
      </View>
      <View className="flex-row items-center">
        <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Date:</Text>
        <Text className={isDark ? 'text-gray-200' : 'text-gray-900'}>{event.date} at {event.time}</Text>
      </View>
      <View className="flex-row items-center">
        <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Location:</Text>
        <Text className={isDark ? 'text-gray-200' : 'text-gray-900'}>{event.location}</Text>
      </View>
      <View className="flex-row items-center">
        <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Participants:</Text>
        <Text className={isDark ? 'text-gray-200' : 'text-gray-900'}>{event.participants} {event.participantsType}</Text>
      </View>
    </View>

    <TouchableOpacity 
      className={`bg-green-600 px-4 py-3 rounded-xl active:scale-95 ${registering === event._id ? 'opacity-50' : ''}`}
      onPress={() => onRegister(event._id)}
      disabled={registering === event._id}
    >
      {registering === event._id ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text className="text-white font-semibold text-center">
          Apply for Event
        </Text>
      )}
    </TouchableOpacity>
  </View>
);


const SMEDashboard = ({ user, onBackToHome, navigation }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [allEvents, setAllEvents] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [registering, setRegistering] = useState(null);
  const [myInterests, setMyInterests] = useState([]);
  const [interestsLoading, setInterestsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('available'); // 'available' or 'applications'

  const fetchAvailableEvents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAvailableEvents();
      const fetchedEvents = response.data.data || response.data;
      
      // Store all events
      setAllEvents(fetchedEvents);
      
      console.log('Fetched events:', fetchedEvents.length);
    } catch (error) {
      console.error('Error fetching events:', error);
      Alert.alert('Error', 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, []);

  // Filter events based on SME's applications
  const filterAvailableEvents = useCallback(() => {
    const appliedEventIds = myInterests.map(interest => interest.event?._id).filter(id => id);
    
    const availableEvents = allEvents.filter(event => {
      // Exclude events that are already assigned to any SME
      if (event.sme && event.sme !== null) {
        return false;
      }
      
      // Exclude events that this SME has already applied to
      if (appliedEventIds.includes(event._id)) {
        return false;
      }
      
      return true;
    });
    
    // Sort by creation date (newest first), then by event date
    const sortedEvents = availableEvents.sort((a, b) => {
      if (a.createdAt && b.createdAt) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (a.date && b.date) {
        return new Date(b.date) - new Date(a.date);
      }
      return 0;
    });
    
    console.log('Available events after filtering:', sortedEvents.length);
    console.log('Filtered out events:', allEvents.length - sortedEvents.length);
    
    setEvents(sortedEvents);
  }, [allEvents, myInterests]);

  const fetchSMEInterests = useCallback(async () => {
    setInterestsLoading(true);
    try {
      console.log('Fetching SME interests...');
      const response = await getSMEInterests();
      console.log('SME interests response:', response);
      console.log('SME interests data:', response.data);
      setMyInterests(response.data || []);
    } catch (error) {
      console.error('Error fetching interests:', error);
    } finally {
      setInterestsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAvailableEvents();
    fetchSMEInterests();
  }, [fetchAvailableEvents, fetchSMEInterests]);

  // Filter events whenever allEvents or myInterests change
  useEffect(() => {
    if (allEvents.length > 0 || myInterests.length >= 0) {
      filterAvailableEvents();
    }
  }, [allEvents, myInterests, filterAvailableEvents]);

  const handleRegisterForEvent = async (eventId) => {
    if (!user?._id) {
      Alert.alert('Error', 'User not found');
      return;
    }

    setRegistering(eventId);
    try {
      console.log('Creating interest for event:', eventId);
      await createInterest(eventId, 'I am interested in this event and would like to participate.');
      console.log('Interest created successfully');
      Alert.alert('Success', 'Your interest has been submitted! The institution will review your application.');
      
      // Refresh both lists
      await fetchSMEInterests(); // This will trigger filtering of available events
      await fetchAvailableEvents();
    } catch (error) {
      console.error('Interest submission error:', error);
      Alert.alert('Error', error.response?.data?.message || 'Failed to submit interest');
    } finally {
      setRegistering(null);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-green-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#f0fdf4'} />

      {/* Header */}
      <View className="px-6 py-4">
        {/* No back button as per previous requests */}
        <View className="items-center mb-8">
          <View className={`w-16 h-16 rounded-full items-center justify-center mb-4 shadow-lg ${isDark ? 'bg-green-700' : 'bg-green-600'}`}>
            <Text className="text-2xl text-white font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || 'S'}
            </Text>
          </View>
          <Text className={`text-2xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {user?.name || 'SME Dashboard'}
          </Text>
          <Text className={`text-center mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Subject Matter Expert
          </Text>

          {/* Expertise Tags */}
          {user?.expertise && user.expertise.length > 0 && (
            <View className="flex-row flex-wrap justify-center mt-3">
              {user.expertise.slice(0, 3).map((exp, index) => (
                <View key={index} className={isDark ? 'bg-green-900 px-3 py-1 rounded-full mr-2 mb-2' : 'bg-green-100 px-3 py-1 rounded-full mr-2 mb-2'}>
                  <Text className={isDark ? 'text-green-200 text-sm' : 'text-green-800 text-sm'}>{exp}</Text>
                </View>
              ))}
              {user.expertise.length > 3 && (
                <View className={isDark ? 'bg-green-900 px-3 py-1 rounded-full' : 'bg-green-100 px-3 py-1 rounded-full'}>
                  <Text className={isDark ? 'text-green-200 text-sm' : 'text-green-800 text-sm'}>+{user.expertise.length - 3} more</Text>
                </View>
              )}
            </View>
          )}
        </View>

        <TouchableOpacity 
          className={`${isDark ? 'bg-gray-800 border border-green-600' : 'bg-white border border-green-600'} px-4 py-3 rounded-xl active:scale-95 mb-4`}
          onPress={async () => {
            await fetchSMEInterests();
            await fetchAvailableEvents();
          }}
        >
          <Text className={`font-semibold text-center ${isDark ? 'text-green-400' : 'text-green-600'}`}>
            Refresh Events
          </Text>
        </TouchableOpacity>

        {/* Tab Buttons */}
        <View className="flex-row mb-6">
          <TouchableOpacity 
            className={`flex-1 px-4 py-3 rounded-l-xl active:scale-95 ${
              activeTab === 'available' 
                ? (isDark ? 'bg-green-600' : 'bg-green-600') 
                : (isDark ? 'bg-gray-700 border border-gray-600' : 'bg-gray-200')
            }`}
            onPress={() => setActiveTab('available')}
          >
            <Text className={`font-semibold text-center ${
              activeTab === 'available' 
                ? 'text-white' 
                : (isDark ? 'text-gray-300' : 'text-gray-700')
            }`}>
              Available Events
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className={`flex-1 px-4 py-3 rounded-r-xl active:scale-95 ${
              activeTab === 'applications' 
                ? (isDark ? 'bg-green-600' : 'bg-green-600') 
                : (isDark ? 'bg-gray-700 border border-gray-600' : 'bg-gray-200')
            }`}
            onPress={() => setActiveTab('applications')}
          >
            <Text className={`font-semibold text-center ${
              activeTab === 'applications' 
                ? 'text-white' 
                : (isDark ? 'text-gray-300' : 'text-gray-700')
            }`}>
              My Applications
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content based on active tab */}
      {activeTab === 'available' ? (
        /* Available Events Section */
        <View className="flex-1 px-6">
          <Text className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Available Events {events.length > 0 && `(${events.length})`}
          </Text>

          {loading ? (
            <View className="flex-1 justify-center items-center">
              <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 shadow-lg items-center`}>
                <ActivityIndicator size="large" color={isDark ? '#22d3ee' : '#16a34a'} />
                <Text className={`mt-4 text-base font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Loading events...</Text>
              </View>
            </View>
          ) : events.length === 0 ? (
            <View className="flex-1 justify-center items-center">
              <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 shadow-lg items-center`}>
                <Text className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>No Events Available</Text>
                <Text className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  No events are currently available for application. Check back later.
                </Text>
              </View>
            </View>
          ) : (
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
              {events.map(event => (
                <EventCard 
                  key={event._id} 
                  event={event} 
                  onRegister={handleRegisterForEvent}
                  registering={registering}
                  isDark={isDark}
                />
              ))}
              <View className="h-6" />
            </ScrollView>
          )}
        </View>
      ) : (
        /* My Applications Section */
        <View className="flex-1 px-6">
          <Text className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            My Applications {myInterests.length > 0 && `(${myInterests.length})`}
          </Text>

          {interestsLoading ? (
            <View className="flex-1 justify-center items-center">
              <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 shadow-lg items-center`}>
                <ActivityIndicator size="large" color={isDark ? '#22d3ee' : '#16a34a'} />
                <Text className={`mt-4 text-base font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Loading applications...</Text>
              </View>
            </View>
          ) : myInterests.length === 0 ? (
            <View className="flex-1 justify-center items-center">
              <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 shadow-lg items-center`}>
                <Text className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>No Applications Yet</Text>
                <Text className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  You haven't applied to any events yet. Switch to "Available Events" to find opportunities.
                </Text>
              </View>
            </View>
          ) : (
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
              {myInterests.map(interest => (
                <View key={interest._id} className={`rounded-xl p-4 mb-3 ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-sm'}`}>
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
                      interest.status === 'approved' ? (isDark ? 'bg-green-900' : 'bg-green-100') :
                      interest.status === 'rejected' ? (isDark ? 'bg-red-900' : 'bg-red-100') :
                      interest.status === 'on_hold' ? (isDark ? 'bg-orange-900' : 'bg-orange-100') : (isDark ? 'bg-yellow-900' : 'bg-yellow-100')
                    }`}>
                      <Text className={`text-xs font-medium ${
                        interest.status === 'approved' ? (isDark ? 'text-green-200' : 'text-green-800') :
                        interest.status === 'rejected' ? (isDark ? 'text-red-200' : 'text-red-800') :
                        interest.status === 'on_hold' ? (isDark ? 'text-orange-200' : 'text-orange-800') : (isDark ? 'text-yellow-200' : 'text-yellow-800')
                      }`}>
                        {interest.status === 'on_hold' ? 'On Hold' : interest.status.charAt(0).toUpperCase() + interest.status.slice(1)}
                      </Text>
                    </View>
                  </View>

                  <View className="space-y-2 mb-3">
                    <View className="flex-row items-center">
                      <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Institution:</Text>
                      <Text className={`font-medium flex-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {interest.institution?.name}
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Applied:</Text>
                      <Text className={isDark ? 'text-gray-200' : 'text-gray-900'}>
                        {new Date(interest.appliedAt).toLocaleDateString()}
                      </Text>
                    </View>
                    {interest.reviewedAt && (
                      <View className="flex-row items-center">
                        <Text className={`text-sm w-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Reviewed:</Text>
                        <Text className={isDark ? 'text-gray-200' : 'text-gray-900'}>
                          {new Date(interest.reviewedAt).toLocaleDateString()}
                        </Text>
                      </View>
                    )}
                  </View>

                  {interest.message && (
                    <View className={`p-3 rounded-lg mb-3 ${
                      interest.status === 'approved' ? 'bg-green-50 border border-green-200' :
                      interest.status === 'rejected' ? 'bg-red-50 border border-red-200' :
                      interest.status === 'on_hold' ? 'bg-orange-50 border border-orange-200' : 'bg-gray-50 border border-gray-200'
                    }`}>
                      <Text className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {interest.message}
                      </Text>
                    </View>
                  )}

                  {interest.status === 'pending' && (
                    <Text className="text-yellow-600 text-sm font-medium">
                      Waiting for institution review
                    </Text>
                  )}

                  {interest.status === 'on_hold' && (
                    <Text className="text-orange-600 text-sm font-medium">
                      Application is on hold - check for updates
                    </Text>
                  )}
                </View>
              ))}
              <View className="h-6" />
            </ScrollView>
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

export default SMEDashboard;