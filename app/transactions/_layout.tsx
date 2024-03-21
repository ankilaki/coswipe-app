import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function TransactionsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false}}>
            <Stack.Screen name="index" options={{
                title: "Transactions",
                headerShown: true,
                headerLeft: () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="chevron-left"size={24} color="black"></Feather>
                    </TouchableOpacity>
                ), 
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
            }} />
            <Stack.Screen name="[id]" options={{
                title: "Id",
                headerShown: false,
            }} />
        </Stack>
    )
}