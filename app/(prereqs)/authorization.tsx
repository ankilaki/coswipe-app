import React from 'react';
import {View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { Redirect } from 'expo-router';
import { acceptAuthorization, acceptTerms, getItemData } from '@/util/apiFunctions';
import { useUserStore } from '@/store/store';
import ActionButton from '@/components/ActionButton';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import analytics from '@react-native-firebase/analytics'


export default function Authorization() {

    const [loading, setLoading] = React.useState(false)
    const [bankData, setBankData] = React.useState<any | null>(null)
    const [userId, token] = useUserStore((state: any) => [state.userId, state.token])
    const [buttonDisabled, setButtonDisabled] = React.useState(false)
    const bank = useUserStore((state: any) => state.userData.bank)

    async function handlePress() {
        setLoading(true)
        setButtonDisabled(true)
        await acceptAuthorization(token)
        await analytics().logEvent("accept-authorization-agreement", {
            userId: userId
        })
        const data = await getItemData(bank, token)
        setBankData(data)
        setLoading(false)
    }

    React.useEffect(() => {
        async function doEffect() {
            setLoading(true)
            const data = await getItemData(bank, token)
            setBankData(data)
            setLoading(false)
        }

        doEffect()

    }, [])

    if (bank && bankData && bankData.authorization) {
        return <Redirect href={"/"} />
    }

    return (
        <View style={styles.keyboardContainer}>
            <CustomSafeAreaView/>
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Authorization Agreement</Text>
                </View>
                <View style={styles.contentContainer}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#7045F8" />
                    ) : (
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <AuthorizationAgreement />
                        </ScrollView>

                    )}
                </View>
                <View style={styles.buttonContainer}>
                    <ActionButton label='Accept' onPress={() => handlePress()} disabled={buttonDisabled}/>
                </View>
            </View>
        </View>
    )

}

function AuthorizationAgreement() {
    return (
        <View>
            <Text style={{ fontFamily: 'Montserrat_400Regular' }}>
                Your Authorization for ACH Debits and Credits{'\n\n'}
                By agreeing to these Terms, you authorize CoSwipe, Inc. (CoSwipe”) to electronically debit and credit your designated deposit account at your designated depository financial institution (your “Bank Account”) via ACH and, if ever applicable, to correct erroneous debits and credits via ACH for subsequent entries (initiated under the terms of my standing authorization) that require my affirmative action to initiate those future entries{'\n\n'}
                You also acknowledge that the amount and frequency of the foregoing debits and credits may vary and that you waive your right to receive prior notice of the amount and date of each debit and credit.{'\n\n'}
                You acknowledge that the electronic authorization contained in this ACH Authorization represents your written authorization for ACH transactions as provided herein and will remain in full force and effect until you notify CoSwipe that you wish to revoke this authorization by emailing support@coswipe.net. You must notify CoSwipe at least 14 Business Days before the scheduled debit date of any ACH transaction from your Bank Account in order to cancel this authorization. If we do not receive notice at least 14 Business Days before the scheduled debit date, we may attempt, in our sole discretion, to cancel the debit transaction. However, we assume no responsibility for our failure to do so.{'\n\n'}
                If you withdraw your electronic authorization contained in this ACH Authorization, we will suspend or close your CoSwipe account, and you will no longer be able to use your CoSwipe account or the Services, except as otherwise expressly provided in our terms of service (<Text style={{ color: 'blue' }}>https://coswipe.net/terms-and-conditions</Text>). Please note that withdrawal of your electronic authorization contained in this ACH Authorization will not apply to transactions performed before the withdrawal of your authorization becomes effective.{'\n\n'}
                In addition to any of your other representations and warranties in this ACH Authorization, you represent that: (a) your browser is equipped with at least 128-bit security encryption; (b) you are capable of printing, storing, or otherwise saving a copy of this electronic authorization for your records; and (c) the ACH transactions you hereby authorize comply with applicable law.{'\n\n'}
                For purposes of these Terms, “Business Day” means Monday through Friday, excluding federal banking holidays.{'\n\n'}
                By clicking Accept, you authorize Coswipe Inc to debit the bank account specified above for any amount owed for charges arising from your use of CoSwipe Inc’ services and/or purchase of products from CoSwipe Inc, pursuant to CoSwipe Inc’ website and terms, until this authorization is revoked. You may amend or cancel this authorization at any time by providing notice to CoSwipe Inc with 30 (thirty) days notice.{'\n\n'}
                If you use CoSwipe Inc’ services or purchase additional products periodically pursuant to CoSwipe Inc’ terms, you authorize CoSwipe Inc to debit your bank account periodically. Payments that fall outside of the regular debits authorized above will only be debited after your authorization is obtained.{'\n\n'}
            </Text>
        </View>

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