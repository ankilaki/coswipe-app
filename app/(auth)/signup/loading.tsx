import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSignUpStore } from '@/store/store';
import { Circles } from 'react-loader-spinner';
import axios from 'axios'
import { signInUser } from '@/util/authFunctions';

export default function Phone() {

    const firstName = useSignUpStore((state:any) => state.firstName)
    const lastName = useSignUpStore((state:any) => state.lastName)
    const phone = useSignUpStore((state:any) => state.phone)
    const email = useSignUpStore((state:any) => state.email)
    const password = useSignUpStore((state:any) => state.password)

    const [error, setError] = React.useState(null)

    React.useEffect(() => {
        axios.post('https://us-central1-coswipe-af54f.cloudfunctions.net/api/v1/auth/signup', {
            firstName, 
            lastName, 
            phone, 
            email, 
            password
        }, { 
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }).then(async (response:any) => {
            if (response.data.userId) {
                await signInUser(email, password).then(() => router.navigate('/(tabs)'))
            }
            else {
                setError(response.data.error)
            }
        }).catch((error:any) => {
            console.error(error)
            setError(error.message)
        })
    }, [])

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                {/* <View style={styles.backContainer}>
                    <Ionicons name='chevron-back' size={32} onPress={() => router.navigate({
                        pathname: '/signup/'
                    })} />
                </View> */}
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Creating your Account</Text>
                </View>
                <View style={styles.contentContainer}>
                    <ActivityIndicator size="large" color="#7045F8"/>

                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    )

}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1
    },
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        padding: 0
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    headerContainer: {
        paddingTop: 10,
        paddingBottom: 10,
        textAlign: 'left',
        width: '80%',
    },
    header: {
        fontWeight: '800',
        fontSize: 36,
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
        backgroundColor: '#7045F8',
        width: 300,
        borderRadius: 10,
        margin: 10
    },
    nextText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 20
    },
    backContainer: {
        display: 'flex',
        flexDirection: 'row',
        width: '95%'
    }
})