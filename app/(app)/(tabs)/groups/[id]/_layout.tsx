import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import { Feather } from '@expo/vector-icons';

export default function GroupsLayout() {
    const { id } = useLocalSearchParams<any>()
    const userId = useUserStore((state: any) => state.userId)
    const groupData = useDataStore((state: any) => state.groupData[id])
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{
                headerShown: true,
                headerTitle: () => (<Text style={{ fontSize: 20, fontFamily: "Montserrat_600SemiBold" }}>{groupData.name}</Text>),
                headerRight: () => (
                    <TouchableOpacity onPress={() => router.navigate(`/groups/${id}/members`)}>
                        <Feather name='users' size={20} color='black'/>
                    </TouchableOpacity>
                ), 
                headerLeft: Platform.OS == 'ios'? () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="chevron-left" size={24} color="black"></Feather>
                    </TouchableOpacity>
                ) : undefined,
            }} />
            <Stack.Screen name="addmembers" options={{
                headerShown: true, 
                presentation: 'modal', 
                title: 'Add Members',
                headerTitleStyle: {
                    fontFamily: 'Montserrat_400Regular'
                },
                headerRight: () => (
                    <TouchableOpacity onPress={() =>  router.back()}>
                        <Feather name="x"size={20} color="black"></Feather>
                    </TouchableOpacity>
                ), 
            }} />
            <Stack.Screen name="members" options={{
                headerShown: true, 
                headerTitle: () => (<Text style={{ fontSize: 20, fontFamily: "Montserrat_600SemiBold" }}>{"Members"}</Text>),
                headerRight: () => {
                    if (!groupData.owner.includes(userId)) {
                        return null
                    }

                    return (
                        <TouchableOpacity onPress={() =>  router.navigate(`/groups/${id}/addmembers`)}>
                            <Feather name="plus"size={20} color="black"></Feather>
                        </TouchableOpacity>
                    )
                }, 
                headerLeft: Platform.OS == 'ios'? () => (
                    <TouchableOpacity onPress={() => router.back()}>
                        <Feather name="chevron-left" size={24} color="black"></Feather>
                    </TouchableOpacity>
                ) : undefined,
            }} />
        </Stack>
    )
}