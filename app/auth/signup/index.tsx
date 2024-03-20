import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { router, useGlobalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSignUpStore } from '@/store/store';

export default function Signup() {
    const setFirstName = useSignUpStore((state: any) => state.setFirstName)
    const setLastName = useSignUpStore((state: any) => state.setLastName)

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate("/auth/")} />
            </SafeAreaView>
            <Text style={styles.header}>What's your Legal Name?</Text>
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setFirstName(s)}
                    placeholder='First Name'
                    secureTextEntry={false}
                    textContentType={'givenName'}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setLastName(s)}
                    placeholder='Last Name'
                    secureTextEntry={false}
                    textContentType={'familyName'}
                />

            </View>
                <TouchableOpacity style={styles.nextButton} onPress={() => router.navigate({
                    pathname: '/auth/signup/phone',
                })}>
                    <Text style={styles.nextText}  >Next</Text>
                    <Feather name='chevron-right' color='#7045F8' size={24}/>
                </TouchableOpacity>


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