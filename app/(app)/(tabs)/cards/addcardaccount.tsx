import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { PlaidLink, LinkLogLevel, LinkSuccess, LinkIOSPresentationStyle, openLink, LinkExit } from 'react-native-plaid-link-sdk';
import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { exchangeToken, getItemData, getLinkToken, initializeCard } from '@/util/apiFunctions';
import { useDataStore, useUserStore } from '@/store/store';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import CustomCard from '@/components/CustomCard';
import LoadingModal from '@/components/LoadingModal';

const CustomPlaidLink = (props: any) => {
    function onPress() {
        var _a;
        (_a = props.onPress) === null || _a === void 0 ? void 0 : _a.call(props);
        openLink(props);
    }
    return <TouchableOpacity style={styles.itemButton} onPress={onPress}>{props.children}</TouchableOpacity>;
};

export default function AddBankAccount() {

    const [loading, setLoading] = React.useState(false)

    const [openedItem, setOpenedItem] = React.useState<string | undefined>(undefined)
    const itemData = useDataStore((state: any) => state.itemData)
    const [userData, token] = useUserStore((state: any) => [state.userData, state.token])
    const [linkToken, setLinkToken] = React.useState<any>({})

    async function handlePress(itemId?: string) {
        setLoading(true)
        let linkToken = null
        if (itemId) {
            setOpenedItem(itemId)
            const data = await getItemData(itemId, token)
            const response = await getLinkToken(token, "card", data.accessToken);
            linkToken = response.link_token
        } else {
            const response = await getLinkToken(token, "card")
            linkToken = response.link_token
        }

        setLoading(false)
        await openLink({
            tokenConfig: {
                token: linkToken,
                noLoadingState: false,
                logLevel: LinkLogLevel.ERROR
            },
            onSuccess: (success: LinkSuccess) => handleSuccess(success),
            onExit: (exit: LinkExit) => console.log(exit.error),
            iOSPresentationStyle: LinkIOSPresentationStyle.MODAL
        })
    }

    async function handleSuccess(success: LinkSuccess, itemId?: string) {
        setLoading(true)
        if (itemId) {
            await initializeCard(itemId, token)
        } else {
            await exchangeToken(success.publicToken, "card", token, success.metadata)
        }
        setLoading(false)
        router.navigate("/cards")
    }

    React.useEffect(() => {
        async function doEffect() {
            const temp: any = {}
            for (const itemId of Object.keys(itemData)) {
                const data = await getItemData(itemId, token)
                const response = await getLinkToken(token, "card", data.accessToken);
                temp[itemId] = response.link_token
            }
            const response = await getLinkToken(token, "card")
            temp['new_card'] = response.link_token
            setLinkToken(temp)
            setLoading(false)
        }
        setLoading(true)
        doEffect()

    }, [])

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.itemContainer}>
                    <Text style={styles.itemHeaderText}>Choose Bank</Text>
                </View>
                <View style={{ ...styles.itemContainer, flexDirection: 'column' }}>
                    {Object.keys(itemData).map((itemId: string) => {

                        const data = itemData[itemId]

                        return (
                            <CustomCard borderless key={itemId}>
                                <View style={{ width: '100%', backgroundColor: '#F4F4F6', borderRadius: 10 }}>
                                    {/* <TouchableOpacity
                                        style={{ justifyContent: 'flex-start', alignItems: 'center', padding: 15, width: '100%', borderRadius: 10, backgroundColor: 'white', flexDirection: 'row' }}
                                        onPress={() => {
                                            handlePress(itemId)
                                        }}
                                    >
                                        <Feather name='briefcase' size={30} color={'black'} />
                                        <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>{data.institution.name}</Text>
                                        <View style={{ flex: 1 }} />
                                    </TouchableOpacity> */}
                                    <CustomPlaidLink
                                        tokenConfig={{
                                            token: linkToken[itemId],
                                            noLoadingState: false,
                                            logLevel: LinkLogLevel.ERROR
                                        }}
                                        onSuccess={(success: LinkSuccess) => handleSuccess(success, itemId)}

                                        onExit={(exit: LinkExit) => console.log(exit.error)}

                                        iOSPresentationStyle={LinkIOSPresentationStyle.MODAL}

                                        onPress={() => {
                                            setOpenedItem(itemId)
                                        }}
                                    >
                                        <Feather name='briefcase' size={30} color={'black'} />
                                        <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>{data.institution.name}</Text>
                                        <View style={{ flex: 1 }} />
                                    </CustomPlaidLink>
                                </View>
                            </CustomCard>
                        )
                    })}

                    <CustomCard borderless>
                        <View style={{ width: '100%', backgroundColor: '#F4F4F6', borderRadius: 10 }}>
                            <CustomPlaidLink
                                tokenConfig={{
                                    token: linkToken['new-card'],
                                    noLoadingState: false,
                                    logLevel: LinkLogLevel.ERROR
                                }}
                                onSuccess={(success: LinkSuccess) => handleSuccess(success)}

                                onExit={(exit: LinkExit) => console.log(exit.error)}

                                iOSPresentationStyle={LinkIOSPresentationStyle.MODAL}
                            >
                                <Feather name='plus' size={30} color={'black'} />
                                <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>{"Other"}</Text>
                                <View style={{ flex: 1 }} />
                            </CustomPlaidLink>
                        </View>
                    </CustomCard>
                </View>


            </ScrollView>
            <View style={styles.footerContainer}>
            </View>
            <LoadingModal loading={loading} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        paddingBottom: 40
    },
    scrollContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        flex: 1,
        flexGrow: 1,
        width: '100%',
        backgroundColor: '#FFFFFF'
    },
    footerContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingVertical: 10,
        borderRadius: 10,
        width: '100%'
    },
    itemHeaderText: {
        fontSize: 18,
        fontFamily: 'Montserrat_500Medium',
        color: 'black'
    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    },
    itemButton: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 15,
        width: '100%',
        borderRadius: 10,
        backgroundColor: 'white',
        flexDirection: 'row'
    }


})