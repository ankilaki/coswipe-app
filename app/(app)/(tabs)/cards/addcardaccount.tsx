import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { PlaidLink, LinkLogLevel, LinkSuccess, LinkIOSPresentationStyle, openLink, LinkExit } from 'react-native-plaid-link-sdk';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { exchangeToken, getItemData, getLinkToken, updateMetadata } from '@/util/apiFunctions';
import { useUserStore } from '@/store/store';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';

const CustomPlaidLink = (props:any) => {
    function onPress() {
        var _a;
        (_a = props.onPress) === null || _a === void 0 ? void 0 : _a.call(props);
        openLink(props);
    }
    return <TouchableOpacity style={styles.nextButton} onPress={onPress}>{props.children}</TouchableOpacity>;
};

export default function AddBankAccount() {

    const [loading, setLoading] = React.useState(false)

    const [linkToken, setLinkToken] = React.useState('')

    const [userData, token] = useUserStore((state: any) => [state.userData, state.token])

    async function handleSuccess(success: LinkSuccess) {
        setLoading(true)
        //await exchangeToken(success.publicToken, "card", token)
        await updateMetadata(userData.bank, success.metadata, token)
        setLoading(false)
        router.navigate("/cards")
    }
    
    React.useEffect(() => {
        async function onLoad() {
            try {
                setLoading(true)
                const data = await getItemData(userData.bank, token)
                const response = await getLinkToken(token, "card", data.accessToken);
                console.log(response)
                setLinkToken(response.link_token)
                setLoading(false)
                console.log(linkToken)

            } catch (error) {
                console.error(error)
            }
        }

        onLoad()
    }, [])

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <CustomSafeAreaView/>
            <View style={styles.container}>
                <View style={styles.contentContainer}>
                    {loading && (
                        <ActivityIndicator size="large" color="#7045F8" />
                    )}
                </View>
                <View style={styles.buttonContainer}>
                    {linkToken && (
                        <CustomPlaidLink
                            tokenConfig={{
                                token: linkToken,
                                noLoadingState: false,
                                logLevel: LinkLogLevel.ERROR
                            }}
                            onSuccess={(success:LinkSuccess) => handleSuccess(success)}

                            onExit={(exit:LinkExit) => console.log(exit.error)}
                            
                            iOSPresentationStyle={LinkIOSPresentationStyle.MODAL}
                        >
                            <Text style={styles.nextText}>Connect Account</Text>
                        </CustomPlaidLink>

                    )}

                </View>
            </View>
        </KeyboardAvoidingView>
    )

}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1, 
        marginBottom: 25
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