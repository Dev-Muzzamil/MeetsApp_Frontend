import React from "react";
import { View, Text, FlatList, TouchableOpacity, Dimensions, StyleSheet } from "react-native";

const EmptyComponent = ({ isDark }) => {
  const { width } = Dimensions.get('window');
  const isSmallScreen = width < 360;
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 32 }}>
      <View style={{ width: isSmallScreen ? 64 : 80, height: isSmallScreen ? 64 : 80, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: isDark ? '#1f2937' : '#fff', elevation: 3 }}>
        <Text style={{ fontSize: isSmallScreen ? 24 : 28, color: isDark ? '#9ca3af' : '#6b7280' }}>EVENTS</Text>
      </View>
      <Text style={{ fontSize: isSmallScreen ? 18 : 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 8, color: isDark ? '#fff' : '#111' }}>No events found</Text>
      <Text style={{ textAlign: 'center', color: isDark ? '#d1d5db' : '#4b5563', paddingHorizontal: 16 }}>
        This institution has no upcoming events at the moment
      </Text>
    </View>
  );
};

export default function EventsList({ events, onBack, institutionName, onEventPress, showInstitutionInfo = true, isDark = false }) {
  const { width } = Dimensions.get('window');
  const isSmallScreen = width < 360;
  
  return (
    <View style={{ flex: 1 }}>
      {/* Events List */}
      <FlatList
        data={events}
        keyExtractor={item => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
        ListEmptyComponent={<EmptyComponent isDark={isDark} />}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity 
              style={{
                marginBottom: 16,
                borderRadius: 16,
                backgroundColor: isDark ? '#1f2937' : '#fff',
                borderWidth: isDark ? 1 : 0,
                borderColor: isDark ? '#374151' : undefined,
                elevation: 3,
                overflow: 'hidden',
              }}
              onPress={() => onEventPress && onEventPress(item)}
            >
              <View style={{ padding: isSmallScreen ? 16 : 20 }}>
                {/* Institution Info - shown for public events list */}
                {showInstitutionInfo && item.institution && (
                  <View style={{ marginBottom: 12, borderRadius: 12, padding: 12, backgroundColor: isDark ? '#374151' : '#dbeafe' }}>
                    <Text style={{ fontWeight: '600', fontSize: 14, color: isDark ? '#60a5fa' : '#2563eb' }}>{item.institution.name}</Text>
                    {item.institution.location && (
                      <Text style={{ fontSize: 12, marginTop: 4, color: isDark ? '#93c5fd' : '#3b82f6' }}>{item.institution.location}</Text>
                    )}
                  </View>
                )}

                {/* Event Header */}
                <View style={{ alignItems: 'center', marginBottom: 12 }}>
                  <Text style={{ fontSize: isSmallScreen ? 18 : 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 8, color: isDark ? '#fff' : '#111' }}>{item.title}</Text>
                  {item.topic && (
                    <Text style={{ fontWeight: '500', textAlign: 'center', marginBottom: 8, fontSize: 13, color: isDark ? '#60a5fa' : '#2563eb' }}>Topic: {item.topic}</Text>
                  )}
                  <Text style={{ textAlign: 'center', color: isDark ? '#d1d5db' : '#4b5563', fontSize: 13 }}>{item.description}</Text>
                </View>

                {/* Event Details */}
                <View style={{ borderRadius: 12, padding: 12, backgroundColor: isDark ? '#374151' : '#f3f4f6' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                    <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                      <Text style={{ fontSize: 12, color: 'white', fontWeight: 'bold' }}>D</Text>
                    </View>
                    <View>
                      <Text style={{ fontWeight: '600', fontSize: 14, color: isDark ? '#60a5fa' : '#2563eb' }}>{new Date(item.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</Text>
                      {item.time && (
                        <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#4b5563' }}>{item.time}</Text>
                      )}
                    </View>
                  </View>
                  {item.location && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                      <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#22c55e', alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                        <Text style={{ fontSize: 12, color: 'white', fontWeight: 'bold' }}>L</Text>
                      </View>
                      <Text style={{ fontWeight: '500', fontSize: 13, color: isDark ? '#d1d5db' : '#374151' }}>{item.location}</Text>
                    </View>
                  )}
                  {(item.participants || item.participantsType) && (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#a78bfa', alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                        <Text style={{ fontSize: 12, color: 'white', fontWeight: 'bold' }}>P</Text>
                      </View>
                      <Text style={{ fontSize: 13, color: isDark ? '#d1d5db' : '#374151' }}>{item.participantsType || 'Participants'}: {item.participants || 'Open'}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
