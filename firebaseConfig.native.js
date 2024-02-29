import { initializeApp} from 'firebase/app';
import { initializeAuth, getReactNativePersistence  } from "@firebase/auth";
import { getFirestore } from '@firebase/firestore'
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// @ts-ignore 
const firebaseConfig = {
    apiKey: "AIzaSyCCVVRfjS33-RvYVW5ZMouC5MVOOTUpCtI",
    authDomain: "coswipe-af54f.firebaseapp.com",
    projectId: "coswipe-af54f",
    storageBucket: "coswipe-af54f.appspot.com",
    messagingSenderId: "327203327076",
    appId: "1:327203327076:web:7f8e65a7858b28c6496371",
    measurementId: "G-4ZV88B0C1N"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const db = getFirestore()
