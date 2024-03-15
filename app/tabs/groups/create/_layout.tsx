import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function GroupCreateLayout() {
    return (
        <Stack screenOptions={{
            headerShown: true,
            title: 'Create a Group',
            headerTitleStyle: {
                fontFamily: 'Montserrat_400Regular'
            },
            headerRight: () => (
                <TouchableOpacity onPress={() => router.navigate('/tabs/groups/')}>
                    <Feather name="x" size={20} color="black"></Feather>
                </TouchableOpacity>
            ),
            headerLeft: () => (
                <TouchableOpacity onPress={() => router.back()}>
                    <Feather name="chevron-left" size={24} color="black"></Feather>
                </TouchableOpacity>
            ),
        }}>
            <Stack.Screen name="index" options={{
                headerShown: true,  
            }} />
            <Stack.Screen name="setcontrols" options={{
                headerShown: true,  
            }} />
        </Stack>
    )
}