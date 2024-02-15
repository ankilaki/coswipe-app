import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { useUserStore } from '@/store/store'

export default function Entry() {
    const user = useUserStore((state:any) => state.userId)

    React.useEffect(() => {
        if (user) {
            console.log('ran here')
            router.replace("/(tabs)/")
        }
    
    }, [user])

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.contentContainer}>
                <Image
                    style={styles.logo}
                    source={require('../../assets/images/Logo.png')}
                />
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity style={styles.signupButton} onPress={() => router.push('/signup/')}>
                        <Text style={styles.signupText}  >SIGN UP</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.signinButton} onPress={() => router.push('/signin')}>
                        <Text style={styles.signinText}>LOGIN</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: 10
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '30%'
    },
    logo: {
        width: 200,
        height: 100,
        resizeMode: 'contain'
    },
    buttonsContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    },
    signupButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        backgroundColor: '#7045F8',
        width: 300,
        borderRadius: 10,
        margin: 10
    },
    signupText: {
        color: 'white',
        fontWeight: '600', 
        fontSize: 20
    },
    signinButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderColor: '#7045F8',
        width: 300,
        borderRadius: 10,
        margin: 10,
        borderWidth: 1
    },
    signinText: {
        fontWeight: '600',
        fontSize: 20,
        color: '#7045F8'
    }
})