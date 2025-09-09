import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const EventCard = ({ event, onApply }) => {
  const getTopicIcon = (topic) => {
    switch (topic?.toLowerCase()) {
      case 'career guidance':
        return '🎯';
      case 'technical workshops':
        return '💻';
      case 'soft skills':
        return '🤝';
      default:
        return '📚';
    }
  };

  const getTopicColor = (topic) => {
    switch (topic?.toLowerCase()) {
      case 'career guidance':
        return '#E74C3C';
      case 'technical workshops':
        return '#3498DB';
      case 'soft skills':
        return '#2ECC71';
      default:
        return '#9B59B6';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

import React from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';

const EventCard = ({ event, onApply }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const getTopicIcon = (topic) => {
    switch (topic?.toLowerCase()) {
      case 'career guidance':
        return '🎯';
      case 'technical workshops':
        return '💻';
      case 'soft skills':
        return '🤝';
      default:
        return '📚';
    }
  };

  const getTopicColor = (topic) => {
    switch (topic?.toLowerCase()) {
      case 'career guidance':
        return isDark ? '#EF4444' : '#E74C3C';
      case 'technical workshops':
        return isDark ? '#3B82F6' : '#3498DB';
      case 'soft skills':
        return isDark ? '#10B981' : '#2ECC71';
      default:
        return isDark ? '#8B5CF6' : '#9B59B6';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View className={`rounded-xl mb-4 shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
      <View className={`p-4 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-blue-50 border-gray-200'} border-b`}>
        <View className="flex-row items-center">
          <View 
            className="w-12 h-12 rounded-full justify-center items-center mr-3"
            style={{ backgroundColor: getTopicColor(event.topic) }}
          >
            <Text className="text-lg">📚</Text>
          </View>
          <View className="flex-1">
            <Text className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{event.topic}</Text>
            <Text className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{event.institution?.name}</Text>
          </View>
        </View>
      </View>
      
      <View className="p-4">
        <View className="flex-row mb-3">
          <View className="flex-row items-center flex-1">
            <Text className={`text-base mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>�</Text>
            <Text className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{formatDate(event.date)}</Text>
          </View>
          <View className="flex-row items-center flex-1">
            <Text className={`text-base mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>🕐</Text>
            <Text className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{event.time}</Text>
          </View>
        </View>
        
        <View className="flex-row mb-3">
          <View className="flex-row items-center flex-1">
            <Text className={`text-base mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>📍</Text>
            <Text className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{event.location}</Text>
          </View>
        </View>
        
        <View className="flex-row mb-4">
          <View className="flex-row items-center flex-1">
            <Text className={`text-base mr-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>👥</Text>
            <Text className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {event.participants} {event.participantsType}
            </Text>
          </View>
        </View>
        
        <View className={`pt-3 ${isDark ? 'border-t border-gray-600' : 'border-t border-gray-200'}`}>
          <Text className={`text-base font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Description</Text>
          <Text className={`text-sm leading-5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{event.description}</Text>
        </View>
      </View>
      
      <View className={`p-4 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-blue-50 border-gray-200'} border-t`}>
        <TouchableOpacity 
          className="bg-blue-600 py-3 px-6 rounded-lg shadow-md active:scale-95"
          onPress={onApply}
        >
          <Text className="text-white text-base font-bold text-center">Apply Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EventCard;
