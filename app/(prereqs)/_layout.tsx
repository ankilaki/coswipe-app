import { Stack } from 'expo-router';
import React from 'react'; 


export default function PrereqsLayout() {
    return (
        <Stack>
            <Stack.Screen name='emailverification' options={{headerShown: false}}/>
            <Stack.Screen name='terms' options={{headerShown: false}}/>
            <Stack.Screen name='authorization' options={{headerShown: false}}/>
            <Stack.Screen name='bankaccount' options={{headerShown: false}}/>
        </Stack>
    )
}