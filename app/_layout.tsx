import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, NavigationProp, ThemeProvider, createNavigationContainerRef } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, useNavigation, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { useColorScheme } from '@/components/useColorScheme';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { useUserStore } from '@/store/store';
import { getUserData } from '@/util/apiFunctions';
import { doc, onSnapshot } from 'firebase/firestore'
import { router } from 'expo-router'
import {
  Montserrat_100Thin, Montserrat_200ExtraLight,
  Montserrat_300Light, Montserrat_400Regular,
  Montserrat_500Medium, Montserrat_600SemiBold,
  Montserrat_700Bold, Montserrat_800ExtraBold,
  Montserrat_900Black
} from '@expo-google-fonts/montserrat';

const { auth, db } = require('@/firebaseConfig.native')

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: 'auth',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const navigationRef = createNavigationContainerRef()

const MainTheme = {
  dark: false,
  colors: {
    background: '#F8F8FA',
    primary: '#7045F8',
    card: '#FBFBFB',
    text: '#000000',
    notification: 'rgb(255, 59, 48)',
    border: '#FBFBFB'
  }
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
    Montserrat_100Thin,
    Montserrat_200ExtraLight,
    Montserrat_300Light,
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Montserrat_800ExtraBold,
    Montserrat_900Black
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

  const setUserStore = useUserStore((state: any) => state.setUser)
  const [user, setUser] = React.useState<any>(null)
  const [unsubUserDoc, setUnsubUserDoc] = React.useState<Function>(() => () => console.log("Ran Unsub"))
  const navigation = useNavigation<NavigationProp<any>>()

  React.useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth State Changed")
      try {

        if (user) {
          console.log(user)
          const uid = user.uid
          const token = await user.getIdToken()
          const data = await getUserData(uid, token)
          setUserStore(uid, token, data)
          setUser(user.uid)
          console.log("Set initial User Data")
          const unsub = onSnapshot(doc(db, "Users", uid), (doc) => {
            console.log("received snapshot")
            setUserStore(uid, token, doc.data())
          }, (error) => {
            console.error(error)
          })
          setUnsubUserDoc(() => unsub)
          navigation.reset({
            routes: [{ name: 'tabs' }]
          });

        } else {
          if (navigationRef.isReady()) {
            const state = navigation.getState()
            navigation.reset({
              routes: [{ name: 'auth' }]
            });
          } else { 
            router.navigate('/auth/')
          }

          setUser(null)
          setUserStore(null, null, null)
          console.log('Cleared User Store')
          unsubUserDoc()

        }
      } catch (error) {
        console.error(error)
      }
    })

    return () => {
      unsubscribe()
      unsubUserDoc()
    }
  }, [])

  if (!loaded) {
    return null
  }
  else if (!user) {
    console.log("no user: redirecting to auth pages")
    return (
      <ThemeProvider value={MainTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="auth" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
    )
  }
  else {
    return <RootLayoutNav />;
  }


}

function RootLayoutNav() {


  return (
    <ThemeProvider value={MainTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="tabs" options={{ headerShown: false }} />
        <Stack.Screen name="account" options={{ headerShown: false, presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  )


}
