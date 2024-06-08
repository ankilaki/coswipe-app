import CustomCard from '@/components/CustomCard';
import { useDataStore, useUserStore } from '@/store/store';
import { getItemData } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { View, Text, ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

function capitalizeFirstLetterOfEveryWord(str: string) {
    // Split the string into an array of words
    const words = str.split(' ');

    // Iterate through each word in the array
    const capitalizedWords = words.map(word => {
        // Capitalize the first letter of each word and append the rest of the word
        return word.charAt(0).toUpperCase() + word.slice(1);
    });

    // Join the capitalized words back into a single string
    return capitalizedWords.join(' ');
}


export default function CardsScreen() {

    const userData = useUserStore((state: any) => state.userData);
    const token = useUserStore((state: any) => state.token);
    const [itemData, setItemData] = React.useState<any>({});
    const [loading, setLoading] = React.useState(true);
    const itemDataStore = useDataStore((state: any) => state.itemData)

    React.useEffect(() => {

        async function doEffect() {
            setLoading(true)
            const tempItemData: any = {}
            if (userData.card.length > 0) {
                for (const card of userData.card) {
                    await getItemData(card, token).then((data) => {
                        tempItemData[card] = { ...data, accountType: 'card' }
                    })
                }
            }
            if (userData.bank) {
                await getItemData(userData.bank, token).then((data) => {
                    tempItemData[userData.bank] = { ...data, accountType: 'bank' }
                })
            }
            setItemData(tempItemData)
            setLoading(false)
        }

        doEffect()
    }, [itemDataStore])

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#7045F8" />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {userData.card.length == 0 && itemData[userData.bank].accounts.length < 2 && (
                    <View style={styles.sectionContainer}>
                        <Text style={styles.descriptionText}>Add a Card to Start Splitting Your Transactions</Text>
                        <TouchableOpacity onPress={() => router.navigate('/cards/addcardaccount')} style={styles.button}>
                            <Text style={styles.buttonText}>Add Card</Text>
                        </TouchableOpacity>


                    </View>

                )}
                {Object.keys(itemData).map((itemId: string) => {

                    const data = itemData[itemId]

                    return (
                        <>
                            {data.accounts.map((account: any) => (
                                <CustomCard key={account.account_id}>
                                    <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center' }}>
                                        <Feather name={account.type == 'depository' ? 'briefcase' : 'credit-card'} size={30} color='black' style={{ marginRight: 20 }} />
                                        <View>
                                            <Text style={{ fontSize: 16, fontFamily: 'Montserrat_600SemiBold', marginBottom: 5 }}>
                                                {`${account.name}`}
                                            </Text>
                                            <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>
                                                {`${data.institution.name}  \u2022\u2022 ${account.mask}`}
                                            </Text>
                                        </View>
                                    </View>
                                </CustomCard>
                            ))}
                        </>

                    )
                })}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F4F6',
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: '#F4F4F6',
        paddingHorizontal: 25,
        paddingTop: 20
    },
    sectionContainer: {
        width: '100%',
        alignItems: 'center'
    },

    buttonText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
        color: 'black'
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        margin: 10,
        borderRadius: 10,
        backgroundColor: '#E0D7FD'
    },
    descriptionText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
        color: 'black',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        marginVertical: 20
    }
});