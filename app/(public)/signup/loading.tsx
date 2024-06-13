import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSignUpStore } from '@/store/store';
import { Circles } from 'react-loader-spinner';
import axios from 'axios'
import { signInUser } from '@/util/authFunctions';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import analytics, { logEvent } from '@react-native-firebase/analytics'

export default function Phone() {

    const firstName = useSignUpStore((state: any) => state.firstName)
    const lastName = useSignUpStore((state: any) => state.lastName)
    const phone = useSignUpStore((state: any) => state.phone)
    const email = useSignUpStore((state: any) => state.email)
    const password = useSignUpStore((state: any) => state.password)
    const address = useSignUpStore((state: any) => state.address)

    const [error, setError] = React.useState(null)

    React.useEffect(() => {
        axios.post('https://us-central1-coswipe-af54f.cloudfunctions.net/api/v1/auth/signup', {
            firstName,
            lastName,
            phone,
            email,
            password, 
            address
        }, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }).then(async (response: any) => {
            if (response.data.userId) {
                await analytics().logSignUp({
                    method: 'app'
                })
                await signInUser(email, password)
            }
            else {
                setError(response.data.error)
            }
        }).catch((error: any) => {
            console.error(error)
            setError(error.message)
        })
    }, [])

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}>
            <CustomSafeAreaView style={styles.container} />
            {/* <View style={styles.backContainer}>
                    <Ionicons name='chevron-back' size={32} onPress={() => router.navigate({
                        pathname: '/signup/'
                    })} />
                </View> */}
            <Text style={styles.header}>Creating your Account</Text>
            <View style={styles.contentContainer}>
                <ActivityIndicator size="large" color="#7045F8" />

            </View>
        </KeyboardAvoidingView>
    )

}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    container: {
        alignItems: 'flex-start',
        paddingHorizontal: 10,
        width: '100%'
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    header: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 32,
        color: 'black'
    },
    buttonContainer: {
        paddingTop: 10,
        paddingBottom: 10
    },
    nextButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 10,
        margin: 10,
        marginBottom: 30,
        flexDirection: 'row'
    },
    nextText: {
        fontFamily: 'Montserrat_500Medium',
        color: '#7045F8',
        fontSize: 20
    },
})