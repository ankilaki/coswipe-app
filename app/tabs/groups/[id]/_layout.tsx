import React from 'react';
import { View, Text } from 'react-native';
import { Stack } from 'expo-router';

export default function GroupsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{
                headerShown: false
            }} />
            <Stack.Screen name="addmembers" options={{
                headerShown: false
            }} />
            <Stack.Screen name="members" options={{
                headerShown: false
            }} />
        </Stack>
    )
}