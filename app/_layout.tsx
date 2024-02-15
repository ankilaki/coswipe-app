import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { useColorScheme } from '@/components/useColorScheme';
import { User, onAuthStateChanged } from 'firebase/auth';
import { useUserStore } from '@/store/store';
import { getUserData } from '@/util/apiFunctions';

const { auth } = require('@/firebaseConfig.native')
export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(auth)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const MainTheme = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    primary: '#7045F8',
    card: '#FAFAFA',
    text: '#000000',
    notification: 'rgb(255, 59, 48)',
    border: '#7045F8'
  }
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {

  const setUserStore = useUserStore((state:any) => state.setUser)
  const user = useUserStore((state:any) => state.uid)

  React.useEffect(() => {
    onAuthStateChanged(auth, async (user) => {

      if (user) {
        const uid = user.uid
        const token = await user.getIdToken()
        const data = await getUserData(uid, token)
        setUserStore(uid, token, data)
        console.log('Created User Store')
      } else {
        setUserStore(null, null, null)
        console.log('Cleared User Store')
      }
    })
  })

  return (
    <ThemeProvider value={MainTheme}>
      {user ? (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      ) : (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        </Stack>

      )}
    </ThemeProvider>
  );
}
