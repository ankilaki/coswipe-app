import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function CashLayout() {
    return (
        <Stack screenOptions={{ headerShown: false}}>
            <Stack.Screen name="index" options={{
                title: "Create a Split",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/")}>
                        <Feather name="x"size={20} color="black"></Feather>
                    </TouchableOpacity>
                ),
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
            }} />
            <Stack.Screen name="cash" options={{
                title: "Create a Split",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/")}>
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
            }} />
            <Stack.Screen name="group" options={{
                title: "Create a Split",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/")}>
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
            }} />
            <Stack.Screen name="transactions" options={{
                title: "Create a Split",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/")}>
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
            }} />
            <Stack.Screen name="config" options={{
                title: "Create a Split",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/")}>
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
            }} />
            <Stack.Screen name="confirm" options={{
                title: "Create a Split",
                headerShown: true,
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/")}>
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
            }} />
        </Stack>
    )
}