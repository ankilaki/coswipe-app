import { Stack } from 'expo-router';
import React from 'react'; 

export default function PublicLayout() {

    return (
        <Stack>
            <Stack.Screen name='entry' options={{headerShown: false}}/>
            <Stack.Screen name='signup' options={{headerShown: false}}/>
            <Stack.Screen name='signin' options={{headerShown: false}}/>
            <Stack.Screen name='resetpassword' options={{headerShown: false}}/>
        </Stack>
    )
}