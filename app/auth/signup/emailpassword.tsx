import CustomTextInput from '@/components/CustomTextInput';
import { useGlobalSearchParams, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { signInUser } from '@/util/authFunctions';
import axios from 'axios'
import { useSignUpStore } from '@/store/store';

export default function EmailPassword() {

    

    

    const setEmail = useSignUpStore((state:any) => state.setEmail)
    const setPassword = useSignUpStore((state:any) => state.setPassword)

    


    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                <View style={styles.backContainer}>
                    <Ionicons name='chevron-back' size={32} onPress={() => router.navigate({pathname: '/auth/signup/phone'})} />
                </View>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Provide Email and Set Password</Text>
                </View>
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