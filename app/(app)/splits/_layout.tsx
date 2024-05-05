import React from 'react';
import { Platform, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function SplitsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false}}>
            <Stack.Screen name="index" options={{
                title: "Splits",
                headerShown: true,
                headerLeft: Platform.OS == 'ios'? () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="chevron-left" size={24} color="black"></Feather>
                    </TouchableOpacity>
                ) : undefined,
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
            }} />
            <Stack.Screen name="[id]" options={{
                title: "Id",
                headerShown: false,
            }} />  
        </Stack>
    )
}