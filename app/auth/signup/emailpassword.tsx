import CustomTextInput from '@/components/CustomTextInput';
import { useGlobalSearchParams, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { signInUser } from '@/util/authFunctions';
import axios from 'axios'
import { useSignUpStore } from '@/store/store';

export default function EmailPassword() {





    const setEmail = useSignUpStore((state: any) => state.setEmail)
    const setPassword = useSignUpStore((state: any) => state.setPassword)




    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate({ pathname: '/auth/signup/phone' })} />
            </SafeAreaView>
            <Text style={styles.header}>Provide Email and Set Password</Text>
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setEmail(s)}
                    placeholder='Email'
                    secureTextEntry={false}
                    textContentType={'emailAddress'}
                    keyboardType={'email-address'}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setPassword(s)}
                    placeholder='Password'
                    secureTextEntry={true}
                    textContentType={'password'}
                />

            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.nextButton} onPress={() => {
                    router.navigate({
                        pathname: '/auth/signup/loading'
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
})