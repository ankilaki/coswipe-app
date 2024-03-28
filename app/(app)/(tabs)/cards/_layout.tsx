import React from 'react';
import { View, Text } from 'react-native';
import { Stack } from 'expo-router';

export default function CardsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{
                headerShown: true,
                headerTitle: () => (<></>),
                headerLeft:() => (
                        <Text style={{ fontSize: 20, fontFamily: "Montserrat_600SemiBold" }}>Cards</Text>
                ), 
                headerRight: () => (
                    <></>
                )
            }} />
            <Stack.Screen name='addcardaccount' options={{headerShown: false}}/>
            <Stack.Screen name='addbankaccount' options={{headerShown: false}}/>
        </Stack>
    )
}