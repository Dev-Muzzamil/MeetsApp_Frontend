import React, { useState, useEffect } from 'react';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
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
import { useColorScheme } from 'react-native';
import { createEvent } from '../api/events';

const CreateEventScreen = ({ institutionId, onBackToDashboard, onEventCreated }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [formData, setFormData] = useState({
    title: '',
    topic: '', // keep as string for now
    description: '',
    date: '',
    time: '',
    location: '',
    participants: '',
    participantsType: '',
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const locationOptions = [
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

  const handleCreateEvent = async () => {
    // Validation
    if (!formData.title || !formData.topic || !formData.date || !formData.time || 
        !formData.location || !formData.participants || !formData.participantsType) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    // Validate participants is a positive integer
    const participantsNum = parseInt(formData.participants, 10);
    if (isNaN(participantsNum) || participantsNum <= 0) {
      Alert.alert('Error', 'Participants must be a positive number');
      return;
    }

    setLoading(true);
    try {
      const eventData = {
        ...formData,
        participants: participantsNum,
        participantsType: formData.participantsType,
      };
      const response = await createEvent(institutionId, eventData);
      console.log('Event created successfully:', response.data);
      Alert.alert(
        'Success', 
        'Event created successfully!', 
        [{ text: 'OK', onPress: onEventCreated }]
      );
    } catch (error) {
      console.error('Event creation error:', error);
      Alert.alert('Error', error.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#eff6ff'} />
      
      {/* Header */}
      <View className="px-6 py-4">
        <TouchableOpacity 
          onPress={onBackToDashboard}
          className="flex-row items-center mb-6"
        >
          <Text className={`text-lg mr-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>←</Text>
          <Text className={`text-base font-medium ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Back to Dashboard</Text>
        </TouchableOpacity>
        
        <Text className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Create New Event
        </Text>
        <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Request a knowledge sharing session
        </Text>
      </View>

      <ScrollView className="flex-1 px-6">
        <View className="space-y-4 pb-8">
          {/* Event Title */}
          <View>
            <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Event Title *</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} p-4 rounded-xl border`}
              placeholder="Enter event title"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.title}
              onChangeText={(value) => handleInputChange('title', value)}
            />
          </View>

          {/* Topic */}
          <View>
            <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Topic *</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} p-4 rounded-xl border`}
              placeholder="e.g., Career Guidance, Soft Skills, Leadership"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.topic}
              onChangeText={(value) => handleInputChange('topic', value)}
            />
          </View>

          {/* Description */}
          <View>
            <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Description</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} p-4 rounded-xl border`}
              placeholder="Detailed description of the event"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.description}
              onChangeText={(value) => handleInputChange('description', value)}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Date and Time Pickers */}
          <View className="flex-row space-x-4">
            <View className="flex-1">
              <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Date *</Text>
              <TouchableOpacity onPress={() => setShowDatePicker(true)} className={`${isDark ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'} p-4 rounded-xl border`}>
                <Text className={isDark ? 'text-white' : 'text-gray-900'}>{formData.date ? formData.date : 'Select date'}</Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={formData.date ? new Date(formData.date) : new Date()}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowDatePicker(false);
                    if (selectedDate) handleInputChange('date', selectedDate.toISOString().split('T')[0]);
                  }}
                />
              )}
            </View>
            <View className="flex-1">
              <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Time *</Text>
              <TouchableOpacity onPress={() => setShowTimePicker(true)} className={`${isDark ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'} p-4 rounded-xl border`}>
                <Text className={isDark ? 'text-white' : 'text-gray-900'}>{formData.time ? formData.time : 'Select time'}</Text>
              </TouchableOpacity>
              {showTimePicker && (
                <DateTimePicker
                  value={formData.time ? new Date(`1970-01-01T${formData.time}:00`) : new Date()}
                  mode="time"
                  display="default"
                  onChange={(event, selectedTime) => {
                    setShowTimePicker(false);
                    if (selectedTime) handleInputChange('time', selectedTime.toTimeString().slice(0,5));
                  }}
                />
              )}
            </View>
          </View>

          {/* Location Text Input */}
          <View>
            <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Location *</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} p-4 rounded-xl border`}
              placeholder="Event venue/location"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.location}
              onChangeText={(value) => handleInputChange('location', value)}
            />
          </View>

          {/* Number of Participants */}
          <View>
            <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Number of Participants *</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} p-4 rounded-xl border`}
              placeholder="Number of participants (e.g., 50)"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.participants}
              onChangeText={(value) => {
                // Only allow numbers
                if (/^\d*$/.test(value)) handleInputChange('participants', value);
              }}
              keyboardType="numeric"
              maxLength={4}
            />
          </View>

          {/* Type of Participants */}
          <View>
            <Text className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Type of Participants *</Text>
            <TextInput
              className={`${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} p-4 rounded-xl border`}
              placeholder="e.g., Students, Teachers, Faculty"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              value={formData.participantsType}
              onChangeText={(value) => handleInputChange('participantsType', value)}
              maxLength={100}
            />
          </View>

          {/* Create Event Button */}
          <TouchableOpacity 
            className={`bg-blue-600 px-6 py-4 rounded-xl shadow-lg active:scale-95 mt-6 ${loading ? 'opacity-50' : ''}`}
            onPress={handleCreateEvent}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-lg font-semibold text-center">
                Create Event
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateEventScreen;