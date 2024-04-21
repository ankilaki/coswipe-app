import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native'
import CustomTextInput from '@/components/CustomTextInput';
import {getAuth, sendPasswordResetEmail } from 'firebase/auth';
import { router } from 'expo-router'
import LoadingModal from '@/components/LoadingModal';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';

export default function SignIn() {

    const [email, setEmail] = React.useState<string>('')
    const [loading, setLoading] = React.useState(false)

    async function handlePress() {
        setLoading(true)
        const auth = getAuth()
        await sendPasswordResetEmail(auth, email)
        setLoading(false)
        router.navigate('/signin')

    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <CustomSafeAreaView style={styles.container} />
            <Text style={styles.header}>Forgot Password</Text>
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={setEmail}
                    placeholder='Email'
                    secureTextEntry={false}
                    textContentType={'emailAddress'}
                />
                <TouchableOpacity style={styles.loginButton} onPress={() => handlePress()}>
                    <Text style={styles.loginText}>Send Reset Email</Text>
                </TouchableOpacity>
            </View>
            <LoadingModal loading={loading} />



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
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    loginButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        backgroundColor: '#7045F8',
        width: 300,
        borderRadius: 10,
        margin: 5,
        marginTop: 30
    },
    loginText: {
        color: 'white',
        fontFamily: 'Montserrat_500Medium',
        fontSize: 16
    },
    header: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 32,
        color: 'black'
    },

})