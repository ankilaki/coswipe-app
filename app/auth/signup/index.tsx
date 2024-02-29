import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { router, useGlobalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSignUpStore } from '@/store/store';

export default function Signup() {
    const setFirstName = useSignUpStore((state:any) => state.setFirstName)
    const firstnamezus = useSignUpStore((state:any) => state.firstName)
    const setLastName = useSignUpStore((state:any) => state.setLastName)

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                <View style={styles.backContainer}>
                    <Ionicons name='chevron-back' size={32} onPress={() => router.navigate("/auth/")}/>
                </View>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>What's your Legal Name?</Text>
                </View>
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
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.nextButton} onPress={() => router.navigate({
                        pathname: '/auth/signup/phone',
                    })}>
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