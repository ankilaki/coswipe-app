import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Stack, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function GroupsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{
                headerShown: true,
                headerTitle: () => (<></>),
                headerLeft: () => (
                    <Text style={{ fontSize: 20, fontFamily: "Montserrat_600SemiBold" }}>Groups</Text>
                ),
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate("/groups/create/")}>
                        <Feather name="plus" size={20} color="black"></Feather>
                    </TouchableOpacity>
                ),
            }} />
            <Stack.Screen name="archived" options={{
                title: "Archived",
                headerShown: true,
                headerLeft: Platform.OS == 'ios' ? () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="chevron-left" size={24} color="black"></Feather>
                    </TouchableOpacity>
                ) : undefined,
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
            }} />
            <Stack.Screen name='create' options={{
                headerShown: false,
                presentation: 'modal'
            }} />
        </Stack>
    )
}