import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function AccountsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, presentation: 'modal'}}>
            <Stack.Screen name="index" options={{
                title: "Account",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="x"size={20} color="black"></Feather>
                    </TouchableOpacity>
                ), 
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
            }} />
        </Stack>
    )
}