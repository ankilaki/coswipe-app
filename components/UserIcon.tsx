import React from 'react'
import { View, Text, Image } from 'react-native'
import { useUserStore } from '@/store/store'
import { getDownloadURL, getStorage, ref } from 'firebase/storage'

type UserIcon = {
    size: number
    firstName?: string
    lastName?: string
    userId?: string
}
export default function UserIcon({ size, firstName, lastName, userId }: UserIcon) {

    const [uri, setUri] = React.useState<string | null>(null)

    React.useEffect(() => {
        async function doEffect() {
            try {
                const storage = getStorage()
                const fileRef = ref(getStorage(), `profile_pics/${userId}`)
                const imageUri = await getDownloadURL(fileRef)
                setUri(imageUri)
            } catch (error) {
                console.log(error)
            }
        }

        doEffect()
    }, [])

    if (uri) {
        return (
            <Image 
                source={{uri: uri}} 
                style={{height: size, width: size, borderRadius: size}}
                resizeMode='contain'
            />
        )
    }

    if (firstName && lastName) {
        return (
            <View style={{ height: size, width: size, borderRadius: size, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{color: 'black',fontSize: 16, fontFamily: 'Montserrat_700Bold'}}>{firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase()}</Text>
            </View>
        )
    }

    return (
        <View style={{ height: size, width: size, borderRadius: size, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        </View>
    )
}