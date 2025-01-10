import { useDataStore } from '@/store/store'
import React from 'react'
import { TouchableOpacity, View, Text } from 'react-native'


type GroupCardProps = {
    id: string
    onPress: Function
}
export default function GroupCard(props: GroupCardProps) {

    const item = useDataStore((state: any) => state.groupData[props.id])

    return (
        <TouchableOpacity
            style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden', elevation: 1, marginVertical: 5 }}
            onPress={() => props.onPress()}
        >
            <View style={{ display: 'flex', height: '100%', padding: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', width: '100%' }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Montserrat_400Regular', flexWrap: 'wrap', flexGrow: 1 }}>{item.name}</Text>
                    <View style={{ height: 15, width: '100%', borderRadius: 10, backgroundColor: '#F4F4F6', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                        <View style={{ backgroundColor: '#E0D7FD', borderRadius: 10, width: `${Math.max(item.totalCharge / item.limit * 100, 5)}%`, height: 13 }} />
                    </View>
                </View>
            </View>

        </TouchableOpacity>
    )
}