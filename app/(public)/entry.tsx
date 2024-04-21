import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'
import { useUserStore } from '@/store/store'
import CustomSafeAreaView from '@/components/CustomSafeAreaView'

export default function Entry() {
    const user = useUserStore((state: any) => state.userId)

    return (
        <View style={styles.container}>
            <CustomSafeAreaView />
            <Image
                style={styles.logo}
                source={require('@/assets/images/Logo.png')}
            />
            <Text style={styles.headerText}>
                Split Bills
                <Text style={{ color: '#7045F8' }}>{' Instantly'}</Text>
            </Text>
            <View style={{ flex: 1 }}></View>
            <View style={styles.contentContainer}>
                <TouchableOpacity style={styles.signupButton} onPress={() => router.push('/signup/')}>
                    <Text style={styles.signupText}  >SIGN UP</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.signinButton} onPress={() => router.push('/signin')}>
                    <Text style={styles.signinText}>LOGIN</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        flex: 1,
        paddingHorizontal: 25,
        paddingBottom: 40
    },
    contentContainer: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 64,
        fontFamily: 'Montserrat_600SemiBold',
        color: 'black'
    },
    logo: {
        width: 125,
        height: 40,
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
        width: '100%',
        borderRadius: 10,
        margin: 10
    },
    signupText: {
        color: 'white',
        fontFamily: 'Montserrat_500Medium',
        fontSize: 20
    },
    signinButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderColor: '#7045F8',
        width: '100%',
        borderRadius: 10,
        margin: 10,
        borderWidth: 1
    },
    signinText: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 20,
        color: '#7045F8'
    }
})