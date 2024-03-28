import React from 'react';
import { KeyboardAvoidingView, SafeAreaView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import {PlaidLink, LinkLogLevel, LinkSuccess, LinkIOSPresentationStyle } from 'react-native-plaid-link-sdk';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { getLinkToken } from '@/util/apiFunctions';
import { useUserStore } from '@/store/store';

export default function AddBankAccount() {

    const [loading, setLoading] = React.useState(false)

    const [linkToken, setLinkToken] = React.useState('')

    const token = useUserStore((state: any) => state.token)

    async function handlePress() {
        try {
            setLoading(true)
            const response = await getLinkToken(token, "bank");
            console.log(response)
            setLinkToken(response.link_token)
            setLoading(false)
            console.log(linkToken)

        } catch (error) {
            console.error(error)
        }

    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Connect your Bank Account</Text>
                </View>
                <View style={styles.contentContainer}>
                    
                        <PlaidLink
                            tokenConfig={{
                                token: linkToken,
                                noLoadingState: false,
                                logLevel: LinkLogLevel.ERROR
                            }}
                            onSuccess={() => console.log('successful')}

                            onExit={() => console.log('exited')}

                            // OPTIONAL - MODAL or FULL_SCREEEN presentation on iOS. Defaults to MODAL.
                            // UI is always presented in full screen on Android.
                            iOSPresentationStyle={LinkIOSPresentationStyle.MODAL}
                        >
                            <Text>Connect Account</Text>
                        </PlaidLink>

                    


                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.nextButton} onPress={handlePress}>
                        <Text style={styles.nextText}  >Connect Account</Text>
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
        backgroundColor: '#7045F8',
        width: 300,
        borderRadius: 10,
        margin: 10
    },
    nextText: {
        color: 'white',
        fontFamily: 'Montserrat_500Medium',
        fontSize: 18
    },
    backContainer: {
        display: 'flex',
        flexDirection: 'row',
        width: '95%'
    }
})