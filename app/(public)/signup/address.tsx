import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSignUpStore } from '@/store/store';


export default function Address() {

    const [address, setAddress] = useSignUpStore((state: any) => [state.address, state.setAddress])

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate({
                    pathname: '/signup/phone'
                })} />
            </SafeAreaView>
            <Text style={styles.header}>Address</Text>
            <ScrollView contentContainerStyle={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({...address, address1: s})}
                    placeholder='Address Line 1'
                    secureTextEntry={false}
                    textContentType={'streetAddressLine1'}
                    keyboardType={'default'}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({...address, address2: s})}
                    placeholder='Address Line 2'
                    secureTextEntry={false}
                    textContentType={'streetAddressLine2'}
                    keyboardType={'default'}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({...address, city: s})}
                    placeholder='City'
                    secureTextEntry={false}
                    textContentType={'addressCity'}
                    keyboardType={'default'}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({...address, state: s})}
                    placeholder='State'
                    secureTextEntry={false}
                    textContentType={'addressState'}
                    keyboardType={'default'}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({...address, zip: s})}
                    placeholder='Zipcode'
                    secureTextEntry={false}
                    textContentType={'postalCode'}
                    keyboardType={'numeric'}
                />

            </ScrollView>
            <TouchableOpacity style={styles.nextButton} onPress={() => {
                router.navigate({
                    pathname: '/signup/emailpassword'
                })
            }} >
                <Text style={styles.nextText}  >Next</Text>
                <Feather name='chevron-right' color='#7045F8' size={24} />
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