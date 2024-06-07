import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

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
                    <TouchableOpacity onPress={() => router.navigate("/cards/addcardaccount/")}>
                        <Feather name="plus"size={20} color="black"></Feather>
                    </TouchableOpacity>
                ), 
            }} />
            <Stack.Screen name='addcardaccount' options={{
                title: "Add a Card",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="x"size={20} color="black"></Feather>
                    </TouchableOpacity>
                ), 
                headerLeft: Platform.OS == 'ios'? () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="chevron-left" size={24} color="black"></Feather>
                    </TouchableOpacity>
                ) : undefined,
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
            }}/>
        </Stack>
    )
}