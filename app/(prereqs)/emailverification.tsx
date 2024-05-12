import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity, ActivityIndicator, AppState } from 'react-native';
import { PlaidLink, LinkLogLevel, LinkSuccess, LinkIOSPresentationStyle, openLink, LinkExit } from 'react-native-plaid-link-sdk';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { exchangeToken, getLinkToken } from '@/util/apiFunctions';
import { useUserStore } from '@/store/store';
import ActionButton from '@/components/ActionButton';
import { applyActionCode, getAuth, sendEmailVerification } from 'firebase/auth';
import CustomTextInput from '@/components/CustomTextInput';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import LoadingModal from '@/components/LoadingModal';


export default function EmailVerification() {

    const [loading, setLoading] = React.useState(false)
    const [sent, setSent] = React.useState(false)
    const [code, setCode] = React.useState('')
    const setEmailVerified = useUserStore((state: any) => state.setEmailVerified)

    async function sendEmail() {
        const user = getAuth().currentUser
        if (user) {
            setLoading(true)
            await sendEmailVerification(user)
            setSent(true)
            setLoading(false)
        }

    }

    async function checkVerification() {
        setLoading(true)
        const auth = getAuth()
        await auth.currentUser?.reload()
        setEmailVerified(auth.currentUser?.emailVerified)
        setLoading(false)
        router.navigate("/")
    }

    React.useEffect(() => {
        const unsubAppState = AppState.addEventListener('change', nextAppState => {
            if (nextAppState == 'active') {
                checkVerification()
            }
        })
        // Unsubscribe on unmount
        return () => {
            unsubAppState.remove()
        }
    }, [])

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <CustomSafeAreaView />
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Verify your Email</Text>
                </View>
                <View style={styles.contentContainer}>
                    {loading && (
                        <ActivityIndicator size="large" color="#7045F8" />
                    )}

                    {sent ? (
                        <>
                            <Text style={{...styles.infoText, fontSize: 20, fontFamily: "Montserrat_500Medium"}}>Verification Email Sent!</Text>
                            {/* <View>
                                <Text style={styles.infoText}>1. Check your email for a verification link from CoSwipe. </Text>
                                <Text style={styles.infoText}>2. Click the link.</Text>
                                <Text style={styles.infoText}>3. Tap the Check Verification button below.</Text>

                            </View> */}

                        </>


                    ) : (
                        <Text style={styles.infoText}>Your Email address has not been verified. Click the button below to send a verification email.</Text>
                    )}





                </View>
                <View style={styles.buttonContainer}>
                    {sent ? (
                        // <ActionButton label='Check Verification' onPress={() => checkVerification()} />
                        <></>
                    ) : (
                        <ActionButton label='Send Verification Email' onPress={() => sendEmail()} />
                    )}



                </View>
            </View>
        </KeyboardAvoidingView>
    )

}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1,
        paddingHorizontal: 25,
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
        flex: 1,

    },
    headerContainer: {
        paddingTop: 10,
        paddingBottom: 10,
        textAlign: 'left',
        width: '100%',
    },
    header: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 32,
        color: 'black'
    },
    buttonContainer: {
        paddingTop: 10,
        paddingBottom: 30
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
    },
    infoText: {
        fontSize: 16,
        fontFamily: "Montserrat_400Regular",
        color: 'black',
        marginVertical: 5
    }
})