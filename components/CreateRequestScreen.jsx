import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function CreateRequestScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [participants, setParticipants] = useState('');
  const [targetGroup, setTargetGroup] = useState('');
  const [duration, setDuration] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const topicOptions = [
    'Career Guidance',
    'What After 10th',
    'Motivational Session',
    'Soft Skills',
    'Technical Workshops',
    'Other'
  ];

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) setDate(selectedDate);
  };

  const handleTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) setTime(selectedTime);
  };

  const formatDate = (d) =>
    d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: '2-digit', year: 'numeric' });

  const formatTime = (t) =>
    t.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#f9fafb'} />
      <ScrollView className="flex-1 p-6">
        <View className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-sm`}>
          <Text className={`text-2xl font-bold text-center mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Create Event Request</Text>
          
          <TouchableOpacity 
            className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} p-4 rounded-lg border mb-4`}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} text-base`}>{topic || 'Select Topic'}</Text>
          </TouchableOpacity>
          
          {showDropdown && (
            <View className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} rounded-lg border mb-4`}>
              {topicOptions.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  className={`p-4 ${index !== topicOptions.length - 1 ? (isDark ? 'border-b border-gray-600' : 'border-b border-gray-200') : ''}`}
                  onPress={() => { setTopic(item); setShowDropdown(false); }}
                >
                  <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          
          <TextInput 
            className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border mb-4`}
            placeholder="Enter Description"
            placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
            value={description} 
            onChangeText={setDescription} 
            multiline 
            numberOfLines={3}
            textAlignVertical="top"
          />
          
          <TouchableOpacity 
            className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-200'} p-4 rounded-lg border mb-4`}
            onPress={() => setShowDatePicker(true)}
          >
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} text-base`}>Date: {formatDate(date)}</Text>
          </TouchableOpacity>
          
          {showDatePicker && (
            <DateTimePicker value={date} mode="date" display="default" onChange={handleDateChange} />
          )}
          
          <TouchableOpacity 
            className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-200'} p-4 rounded-lg border mb-4`}
            onPress={() => setShowTimePicker(true)}
          >
            <Text className={`${isDark ? 'text-gray-200' : 'text-gray-700'} text-base`}>Time: {formatTime(time)}</Text>
          </TouchableOpacity>
          
          {showTimePicker && (
            <DateTimePicker value={time} mode="time" display="default" onChange={handleTimeChange} />
          )}
          
          <TextInput 
            className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border mb-4`}
            placeholder="Number of Participants"
            placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
            keyboardType="numeric" 
            value={participants} 
            onChangeText={setParticipants} 
          />
          
          <TextInput 
            className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border mb-4`}
            placeholder="Target Group (e.g., 10th Students)"
            placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
            value={targetGroup} 
            onChangeText={setTargetGroup} 
          />
          
          <TextInput 
            className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border mb-4`}
            placeholder="Duration (in hours)"
            placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
            keyboardType="numeric" 
            value={duration} 
            onChangeText={setDuration} 
          />
          
          <TextInput 
            className={`${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} p-4 rounded-lg border mb-6`}
            placeholder="Location"
            placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
            value={location} 
            onChangeText={setLocation} 
          />
          
          <TouchableOpacity className="bg-blue-600 p-4 rounded-lg shadow-lg active:scale-95">
            <Text className="text-white text-lg font-semibold text-center">SUBMIT REQUEST</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
