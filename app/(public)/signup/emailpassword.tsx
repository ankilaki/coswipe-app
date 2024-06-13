import CustomTextInput from '@/components/CustomTextInput';
import { useGlobalSearchParams, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { signInUser } from '@/util/authFunctions';
import axios from 'axios'
import { useSignUpStore } from '@/store/store';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';

export default function EmailPassword() {





    const [email, setEmail] = useSignUpStore((state: any) => [state.email, state.setEmail])
    const [password, setPassword] = useSignUpStore((state: any) => [state.password, state.setPassword])

    const [error, setError] = React.useState<any>({ email: null, password: null });
    const isFirstRenderEmail = React.useRef(true);
    const isFirstRenderPassword = React.useRef(true);

    React.useEffect(() => {
        if (isFirstRenderEmail.current) {
            isFirstRenderEmail.current = false;
            return; // Skip the effect during the initial mount
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setError({
            ...error,
            email: !emailRegex.test(email) ? "Invalid Email" : null,
        });
    }, [email]);

    React.useEffect(() => {
        if (isFirstRenderPassword.current) {
            isFirstRenderPassword.current = false;
            return; // Skip the effect during the initial mount
        }

        let errorMessage = ""
        if (password.length < 8) {
            errorMessage += '\t\u2022 At least 8 Characters\n';
        }
    
        // Check if password contains at least one uppercase letter
        if (!/[A-Z]/.test(password)) {
            errorMessage += '\t\u2022 Uppercase Letter\n';
        }
    
        // Check if password contains at least one lowercase letter
        if (!/[a-z]/.test(password)) {
            errorMessage += '\t\u2022 Lowercase Letter\n';
        }
    
        // Check if password contains at least one digit
        if (!/\d/.test(password)) {
            errorMessage += '\t\u2022 Number\n';
        }
    
        // Check if password contains at least one special character
        if (!/[^A-Za-z0-9]/.test(password)) {
            errorMessage += '\t\u2022 Special Character\n';
        }

        setError({
            ...error,
            password: errorMessage ? "Missing: \n" + errorMessage : null,
        });
    }, [password]);


    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}>
            <CustomSafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate('/signup/address')} />
            </CustomSafeAreaView>
            <Text style={styles.header}>Provide Email and Set Password</Text>
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setEmail(s)}
                    placeholder='Email'
                    secureTextEntry={false}
                    textContentType={'emailAddress'}
                    keyboardType={'email-address'}
                />
                {error.email && (<View style={{width: 280}}><Text style={styles.errorText}>{error.email}</Text></View>)}
                <CustomTextInput
                    onChangeText={(s: string) => setPassword(s)}
                    placeholder='Password'
                    secureTextEntry={true}
                    textContentType={'password'}
                />
                {error.password && (<View style={{width: 280}}><Text style={styles.errorText}>{error.password}</Text></View>)}

            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.nextButton} onPress={() => {
                    router.navigate({
                        pathname: '/signup/loading'
                    })
                }} >
                    <Text style={styles.nextText}  >Next</Text>
                    <Feather name='chevron-right' size={24} color='#7045F8' />
                </TouchableOpacity>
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
    errorText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 14,
        color: '#7045F8'
    }
})