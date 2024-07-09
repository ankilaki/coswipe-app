import React from 'react'
import { View, Text, Image } from 'react-native'
import { useUserStore } from '@/store/store'
import storage from '@react-native-firebase/storage'
import { getUser, getUserIconUrl } from '@/store/cache'

type UserIcon = {
    size: number
    userId: string
}
export default function UserIcon({ size, userId }: UserIcon) {

    const [uri, setUri] = React.useState<string | null>(null)
    const [firstName, setFirstName] = React.useState<string | null>(null)
    const [lastName, setLastName] = React.useState<string | null>(null)
    const token = useUserStore((state: any) => state.token)

    React.useEffect(() => {
        async function doEffect() {
            try {
                if (userId) {
                    setUri(await getUserIconUrl(userId))
                }
                    
                if (!uri) {
                    const data = await getUser(userId, token)
                    setFirstName(data.firstName)
                    setLastName(data.lastName)
                }
            } catch (error) {
                console.log(error)
            }
        }

        doEffect()
    }, [])

    if (uri) {
        return (
            <Image 
                source={{
                    uri: uri, 
                }} 
                style={{height: size, width: size, borderRadius: size}}
                resizeMode="contain"
            />
        )
    }

    if (firstName && lastName) {
        return (
            <View style={{ height: size, width: size, borderRadius: size, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{color: 'black',fontSize: size * 1 / 2 , fontFamily: 'Montserrat_700Bold'}}>{firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase()}</Text>
            </View>
        )
    }

    return (
        <View style={{ height: size, width: size, borderRadius: size, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        </View>
    )
}