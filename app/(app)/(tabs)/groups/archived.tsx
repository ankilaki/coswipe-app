import { useDataStore } from '@/store/store'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import React from 'react'
import {
    ScrollView,
    View,
    Text,
    Touchable,
    TouchableOpacity,
} from 'react-native'

export default function ArchivedScreen() {

    const groupData = useDataStore((state: any) => state.groupData)


    return (
        <ScrollView contentContainerStyle={{ flexDirection: 'column', alignItems: 'center', flexGrow: 1, backgroundColor: '#FFFFFF', paddingVertical: 20 }}>
            {Object.keys(groupData).filter((groupId) => !groupData[groupId].active).map((groupId) => {
                const data = groupData[groupId]

                return (
                    <TouchableOpacity
                        style={{width: '100%', paddingHorizontal: 20, marginVertical: 10, borderRadius: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}
                        onPress={() => router.push(`/groups/${groupId}/`)}
                    >
                        <Text style={{fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap'}}>{data.name}</Text>
                        <Feather name='chevron-right' color={'black'} size={24}/>
                    </TouchableOpacity>
                )
            })}

        </ScrollView>

    )
}