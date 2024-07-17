import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import { Feather } from '@expo/vector-icons';

export default function SplitIdLayout() {
    const { id } = useLocalSearchParams<any>()
    const userId = useUserStore((state: any) => state.userId)
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{
                headerShown: true,
                title: 'Splits',
                headerTitle: () => {
                    const data = useDataStore((state: any) => state.splitData[id])
                    if (data) {
                        return (<Text style={{ fontSize: 20, fontFamily: "Montserrat_600SemiBold" }}>{data ? data.transactionData.name.substring(0, 20) : ""}</Text>)
                    }  
                },
                headerLeft: Platform.OS == 'ios' ? () => (
                    <TouchableOpacity onPress={() => {
                        if (router.canGoBack()) {
                            router.back()
                        } else {
                            router.navigate("/")
                        }
                        
                    }}>
                        <Feather name="chevron-left" size={24} color="black"></Feather>
                    </TouchableOpacity>
                ) : undefined,
            }} />
        </Stack>
    )
}