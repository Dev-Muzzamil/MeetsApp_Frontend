import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  SME_ID: 'sme_id',
  SME_PROFILE: 'sme_profile',
  AUTH_TOKEN: 'auth_token',
};

export const storeSMEId = async (smeId) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SME_ID, smeId);
  } catch (error) {
    console.error('Error storing SME ID:', error);
    throw error;
  }
};

export const getSMEId = async () => {
  try {
    const smeId = await AsyncStorage.getItem(STORAGE_KEYS.SME_ID);
    return smeId;
  } catch (error) {
    console.error('Error getting SME ID:', error);
    return null;
  }
};

export const removeSMEId = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.SME_ID);
  } catch (error) {
    console.error('Error removing SME ID:', error);
    throw error;
  }
};

export const storeSMEProfile = async (profile) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SME_PROFILE, JSON.stringify(profile));
  } catch (error) {
    console.error('Error storing SME profile:', error);
    throw error;
  }
};

export const getSMEProfile = async () => {
  try {
    const profile = await AsyncStorage.getItem(STORAGE_KEYS.SME_PROFILE);
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error getting SME profile:', error);
    return null;
  }
};

export const clearAllSMEData = async () => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.SME_ID,
      STORAGE_KEYS.SME_PROFILE,
    ]);
  } catch (error) {
    console.error('Error clearing SME data:', error);
    throw error;
  }
};
