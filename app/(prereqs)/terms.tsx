import React from 'react';
import {SafeAreaView, View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { Redirect } from 'expo-router';
import { acceptTerms} from '@/util/apiFunctions';
import { useUserStore } from '@/store/store';
import ActionButton from '@/components/ActionButton';
import { termsandconditions } from '@/assets/termsandconditions';


export default function EmailVerification() {

    const [loading, setLoading] = React.useState(false)
    const token = useUserStore((state: any) => state.token)
    const terms = useUserStore((state: any) => state.userData.acceptedTerms)

    async function handlePress() {
        setLoading(true)
        await acceptTerms(token)
        setLoading(false)
    }

    if (terms) {
        return <Redirect href={"/"}/>
    }

    return (
        <View style={styles.keyboardContainer}>
            <SafeAreaView />
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Terms and Conditions</Text>
                </View>
                <View style={styles.contentContainer}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#7045F8" />
                    ) : (
                        <ScrollView>
                            <Text style={{fontFamily: 'Montserrat_400Regular'}}>{termsandconditions}</Text>
                        </ScrollView>
                    )}
                </View>
                <View style={styles.buttonContainer}>
                <ActionButton label='Accept' onPress={() => handlePress()} />



                </View>
            </View>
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
