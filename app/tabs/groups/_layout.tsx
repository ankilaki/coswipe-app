import React from 'react';
import { View, Text } from 'react-native';
import { Stack } from 'expo-router';

export default function GroupsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{
                headerShown: true,
                headerTitle: () => (<></>),
                headerLeft:() => (
                        <Text style={{ fontSize: 20, fontFamily: "Montserrat_600SemiBold" }}>Groups</Text>
                ), 
                headerRight: () => (
                    <></>
                )
            }} />
        </Stack>
    )
}