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
                        <Text style={{ fontSize: 20, fontFamily: "Montserrat_700Bold" }}>Groups</Text>
                ), 
                headerRight: () => (
                    <></>
                )
            }} />
            <Stack.Screen name='/[id]' options={{
                headerShown: false
            }}/>
        </Stack>
    )
}