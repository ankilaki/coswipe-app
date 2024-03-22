import React from 'react';
import { Stack } from 'expo-router';

export default function AuthLayout() {
    return (
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="addbankaccount" options={{headerShown: false, animation: 'flip'}}/>
            <Stack.Screen name="addcardaccount" options={{headerShown: false, animation: 'flip'}}/>
        </Stack>
    )
}