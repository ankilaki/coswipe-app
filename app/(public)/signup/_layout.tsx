import React from 'react';
import { Stack } from 'expo-router';

export default function AuthLayout() {
    return (
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="index" options={{headerShown: false, animation: 'flip'}}/>
            <Stack.Screen name="phone" options={{headerShown: false, animation: 'flip'}}/>
            <Stack.Screen name="emailpassword" options={{headerShown: false, animation: 'flip'}}/>
            <Stack.Screen name="address" options={{headerShown: false, animation: 'flip'}}/>
            <Stack.Screen name="loading" options={{headerShown: false, animation: 'flip'}}/>
        </Stack>
    )
}