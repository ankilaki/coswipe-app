import React from 'react';
import { Stack } from 'expo-router';

export default function AuthLayout() {
    return (
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="index" options={{headerShown: false, animation: 'flip'}}/>
            <Stack.Screen name="signin" options={{headerShown: false}}/>
            <Stack.Screen name="signup" options={{headerShown: false}}/>
        </Stack>
    )
}