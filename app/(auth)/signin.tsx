import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomTextInput from '@/components/CustomTextInput';
import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';
import { router } from 'expo-router'

export default function SignIn() {

    const [email, setEmail] = React.useState<string>('')
    const [password, setPassword] = React.useState<string>('')

    async function handleLogin() {
        signInWithEmailAndPassword(getAuth(), email, password)
            .then(user => {
                if (user) {
                    console.log(user)
                    router.replace("/(tabs)")
                }
            }).catch(error => {
                alert(error.message)
            })
    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer}  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <SafeAreaView style={styles.container}>
            
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={setEmail}
                    placeholder='Email'
                    secureTextEntry={false}
                    textContentType={'emailAddress'}
                />
                <CustomTextInput
                    onChangeText={setPassword}
                    placeholder='Password'
                    secureTextEntry={true}
                    textContentType={'password'}
                />
                <TouchableOpacity style={styles.loginButton} onPress={() => handleLogin()}>
                    <Text style={styles.loginText}>LOGIN</Text>
                </TouchableOpacity>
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
        justifyContent: 'center',
        flex: 1,
        padding: 10
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        height: '30%',
        width: '80%'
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
        fontWeight: '600',
        fontSize: 20
    }

})