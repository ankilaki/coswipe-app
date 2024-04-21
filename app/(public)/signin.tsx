import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native'
import CustomTextInput from '@/components/CustomTextInput';
import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';
import { router } from 'expo-router'
import LoadingModal from '@/components/LoadingModal';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';

export default function SignIn() {

    const [email, setEmail] = React.useState<string>('')
    const [password, setPassword] = React.useState<string>('')
    const [loading, setLoading] = React.useState(false)

    async function handleLogin() {
        setLoading(true)
        await signInWithEmailAndPassword(getAuth(), email, password)
            .catch(error => {
                alert(error.message)
            })
        setLoading(false)
        
    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <CustomSafeAreaView style={styles.container}/>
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
                        <Text style={styles.loginText}>Login</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.resetButton} onPress={() => router.navigate('/resetpassword')}>
                        <Text style={styles.resetText}>Forgot Password?</Text>
                    </TouchableOpacity>
                </View>
                <LoadingModal loading={loading}/>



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
    resetButton: {
        alignItems: 'center', 
        justifyContent: 'center', 
        marginTop: 10
    }, 
    resetText: {
        fontSize: 14, 
        fontFamily: 'Montserrat_400Regular', 
        color: '#7045F8'
    }

})