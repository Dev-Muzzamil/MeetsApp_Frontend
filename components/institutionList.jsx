import React from "react";
import { View, Text, FlatList, TouchableOpacity, Dimensions } from "react-native";

const EmptyComponent = ({ isDark }) => {
  const { width } = Dimensions.get('window');
  const isSmallScreen = width < 360;
  
  return (
    <View className="flex-1 justify-center items-center py-8">
      <View className={`${isSmallScreen ? 'w-16 h-16' : 'w-20 h-20'} rounded-2xl items-center justify-center mb-4 shadow-lg elevation-3 ${
        isDark ? 'bg-gray-800' : 'bg-white'
      }`}>
        <Text className={`${isSmallScreen ? 'text-2xl' : 'text-3xl'}`}>🏫</Text>
      </View>
      <Text className={`${isSmallScreen ? 'text-lg' : 'text-xl'} font-bold text-center mb-2 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        No institutions found
      </Text>
      <Text className={`text-center leading-relaxed max-w-sm px-4 ${
        isDark ? 'text-gray-300' : 'text-gray-600'
      }`}>
        Check back later for updates or contact support
      </Text>
    </View>
  );
};

export default function InstitutionList({ institutions, onViewEvents, isDark = false }) {
  const { width } = Dimensions.get('window');
  const isSmallScreen = width < 360;
  
  return (
    <FlatList
      data={institutions}
      keyExtractor={item => item._id}
      showsVerticalScrollIndicator={false}
      className="pb-4"
      renderItem={({ item }) => (
        <View className={`mb-4 rounded-xl shadow-lg overflow-hidden elevation-3 ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'
        }`}>
          <View className={`p-${isSmallScreen ? '4' : '5'}`}>
            {/* Institution Header */}
            <View className="items-center mb-4">
              <Text className={`${isSmallScreen ? 'text-lg' : 'text-xl'} font-bold text-center mb-2 leading-tight ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {item.name}
              </Text>
              <View className="flex-row items-center">
                <Text className="text-blue-500 text-sm mr-1">📍</Text>
                <Text className={`text-center text-sm ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {item.location}
                </Text>
              </View>
            </View>
            
            {/* Action Button */}
            <TouchableOpacity 
              className="bg-blue-600 py-3 rounded-xl shadow-lg active:scale-95 elevation-2"
              onPress={() => onViewEvents(item._id, item.name)}
            >
              <Text className={`text-white font-semibold text-center ${
                isSmallScreen ? 'text-sm' : 'text-base'
              }`}>
                View Events
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      ListEmptyComponent={() => <EmptyComponent isDark={isDark} />}
    />
  );
}