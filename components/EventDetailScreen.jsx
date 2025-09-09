import React from "react";
import { View, Text, ScrollView, useColorScheme, TouchableOpacity } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const Section = ({ label, value, isDark, accent, bordered, small, icon }) => (
  <View className={bordered ? "border-t border-gray-700 pt-4 mt-4" : ""}>
    <View className="flex-row items-center mb-2">
      {icon && (
        <Text className="text-lg mr-2">{icon}</Text>
      )}
      <Text
        className={`${
          isDark ? "text-gray-400" : "text-gray-600"
        } font-medium ${small ? "text-sm" : "text-sm"}`}
      >
        {label}
      </Text>
    </View>
    <Text
      className={`${isDark ? "text-white" : "text-gray-900"} font-semibold ${
        accent || ""
      } ${small ? "text-base" : "text-lg"} leading-relaxed`}
    >
      {value}
    </Text>
  </View>
);

const EventDetailScreen = ({ route, navigation, event: propEvent, onBack }) => {
  const event = route?.params?.event || propEvent;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  // Handle hardware back button
  React.useEffect(() => {
    const handler = () => {
      if (onBack) {
        onBack();
      } else {
        navigation.goBack();
      }
      return true;
    };
    const sub = require('react-native').BackHandler.addEventListener('hardwareBackPress', handler);
    return () => sub.remove();
  }, [navigation, onBack]);

  if (!event) {
    return (
      <View className="flex-1 justify-center items-center px-6">
        <View className={`p-8 rounded-2xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <Text className={`text-lg font-semibold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
            No Event Data
          </Text>
          <Text className={`text-sm text-center mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Event information is not available.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView className={`flex-1 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
      {/* Header with Back Button */}
      <View className={`px-6 py-4 ${isDark ? 'bg-gray-800' : 'bg-white'} border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
        <TouchableOpacity onPress={() => onBack ? onBack() : navigation.goBack()} className="flex-row items-center">
          <Text className={`text-lg mr-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>←</Text>
          <Text className={`text-base font-medium ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* Hero Section */}
        <View className={`px-6 py-6 ${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'}`}>
          <Text className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {event.title}
          </Text>
          {event.institution?.name && (
            <View className="flex-row items-center">
              <Text className={`text-base font-medium ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                {event.institution.name}
              </Text>
            </View>
          )}
        </View>

        <View className="px-6 py-6">
          <View className={`rounded-2xl p-6 shadow-xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
            <Section
              label="Topic"
              value={event.topic}
              isDark={isDark}
            />

            {event.description && (
              <Section
                label="Description"
                value={event.description}
                isDark={isDark}
                bordered
              />
            )}

            <View className="border-t border-gray-700 pt-4 mt-4">
              <View className="flex-row justify-between">
                <View className="flex-1 mr-4">
                  <Section
                    label="Date"
                    value={event.date}
                    isDark={isDark}
                    small
                  />
                </View>
                <View className="flex-1">
                  <Section
                    label="Time"
                    value={event.time}
                    isDark={isDark}
                    small
                  />
                </View>
              </View>
            </View>

            {event.location && (
              <Section
                label="Location"
                value={event.location}
                isDark={isDark}
                bordered
                accent={isDark ? "text-green-300" : "text-green-700"}
              />
            )}

            {(event.participants || event.participantsType) && (
              <View className="border-t border-gray-700 pt-4 mt-4">
                <Section
                  label="Number of Participants"
                  value={event.participants ? event.participants : "Not specified"}
                  isDark={isDark}
                  accent={isDark ? "text-purple-300" : "text-purple-700"}
                />
                <Section
                  label="Type of Participants"
                  value={event.participantsType ? event.participantsType : "Not specified"}
                  isDark={isDark}
                  accent={isDark ? "text-purple-300" : "text-purple-700"}
                />
              </View>
            )}

            {event.institution && (
              <View className="border-t border-gray-700 pt-4 mt-4">
                <View className="flex-row items-center mb-3">
                  <Text className="text-blue-400 font-semibold text-base">
                    Institution Details
                  </Text>
                </View>
                <View className={`rounded-xl p-4 ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <Text className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {event.institution.name}
                  </Text>
                  {event.institution.email && (
                    <View className="flex-row items-center mb-1">
                      <Text className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                        {event.institution.email}
                      </Text>
                    </View>
                  )}
                  {event.institution.location && (
                    <View className="flex-row items-center mb-1">
                      <Text className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                        {event.institution.location}
                      </Text>
                    </View>
                  )}
                  {event.institution.type && (
                    <View className="flex-row items-center mb-1">
                      <Text className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                        {event.institution.type}
                      </Text>
                    </View>
                  )}
                  {event.institution.description && (
                    <View className="flex-row items-center mb-1">
                      <Text className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                        {event.institution.description}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            )}
          </View>
        </View>
        {/* Bottom spacing */}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default EventDetailScreen;
