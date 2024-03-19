import React from 'react'
import { View, Text } from 'react-native'
import { useUserStore } from '@/store/store'

type UserIcon = {
    size: number
    firstName: string
    lastName: string
}
export default function UserIcon({ size, firstName, lastName }: UserIcon) {

    return (
        <View style={{ height: size, width: size, borderRadius: size, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{color: 'black',fontSize: 16, fontFamily: 'Montserrat_700Bold'}}>{firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase()}</Text>
        </View>
    )
}