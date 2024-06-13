import React from 'react';
import { SessionProvider, useSession } from "@/components/providers/authcontext";
import { Text } from 'react-native'
import { Redirect, Slot, Stack } from 'expo-router';
import {
    Montserrat_100Thin, Montserrat_200ExtraLight,
    Montserrat_300Light, Montserrat_400Regular,
    Montserrat_500Medium, Montserrat_600SemiBold,
    Montserrat_700Bold, Montserrat_800ExtraBold,
    Montserrat_900Black
} from '@expo-google-fonts/montserrat';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { ThemeProvider } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export {
    // Catch any errors thrown by the Layout component.
    ErrorBoundary,
} from 'expo-router';


//const { auth, db } = require('@/firebaseConfig.native')

SplashScreen.preventAutoHideAsync();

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

export default function AppLayout() {



    const [fontsLoaded, error] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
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

    if (fontsLoaded) {
        SplashScreen.hideAsync();
    }

    return (
        <SessionProvider>
            <ThemeProvider value={MainTheme}>
                <SafeAreaProvider>
                    <Slot />
                </SafeAreaProvider>
            </ThemeProvider>
        </SessionProvider>

    )

}