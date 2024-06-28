import { getUserData } from '@/util/apiFunctions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import storage from '@react-native-firebase/storage'

// Function to save data to AsyncStorage with an expiration time
const saveToCache = async (key: string, data: any, ttl: number) => {
    const expiryTime = Date.now() + ttl;
    const dataToSave = { value: data, expiryTime };
    await AsyncStorage.setItem(key, JSON.stringify(dataToSave));
};

// Function to get data from AsyncStorage
const getFromCache = async (key: string) => {
    const data = await AsyncStorage.getItem(key);
    if (!data) return null;
    const parsedData = JSON.parse(data);
    if (Date.now() > parsedData.expiryTime) {
        await AsyncStorage.removeItem(key);
        return null;
    }
    return parsedData.value;
};

// Function to get user data, either from the cache or by fetching fresh data
const getUser = async (userId: string, token: string, onLoading?: Function) => {
    const cacheKey = 'user_data/' + userId;
    const cacheTTL = 1000 * 60 * 60 * 24 * 3;

    // Try to get data from the cache
    let userData = await getFromCache(cacheKey);
    if (userData) {
        return userData;
    }

    // If no valid cache, fetch fresh data
    if (onLoading) {
        onLoading()
    }
    userData = await getUserData(userId, token);

    // Save the fresh data to the cache
    await saveToCache(cacheKey, userData, cacheTTL);

    return userData;
};

const getUserIconUrl = async (userId: string) => {
    const cacheKey = 'user_profile_pics/' + userId;
    const cacheTTL = 1000 * 60 * 60 * 24 * 3;

    // Try to get data from the cache
    let uri = await getFromCache(cacheKey);
    if (uri) {
        return uri;
    }

    try {
        const fileRef = storage().ref(`profile_pics/${userId}`)
        uri = await fileRef.getDownloadURL()
        await saveToCache(cacheKey, uri, cacheTTL);
        return uri;
    } catch (error) {
        return null
    }

};

export { getUser, getUserIconUrl };