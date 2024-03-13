import CustomCard from '@/components/CustomCard';
import { useUserStore } from '@/store/store';
import { getItemData } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { View, Text, ActivityIndicator, ScrollView, StyleSheet } from 'react-native';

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

    React.useEffect(() => {

        async function doEffect() {
            setLoading(true)
            const tempItemData: any = {}
            if (userData.card) {
                await getItemData(userData.card, token).then((data) => {
                    tempItemData[userData.card] = { ...data, accountType: 'card' }
                })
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
    }, [])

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
                {Object.keys(itemData).map((itemId: string) => {

                    const data = itemData[itemId]

                    return (
                        <CustomCard key={itemId}>
                            <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center' }}>
                                <Feather name={data.accountType == 'bank' ? 'briefcase' : 'credit-card'} size={30} color='black' style={{marginRight: 20}}/>
                                <View>
                                    <Text style={{fontSize: 16, fontFamily: 'Montserrat_600SemiBold', marginBottom: 5}}>
                                        {data.name}
                                    </Text>
                                    <Text style={{fontSize: 14, fontFamily: 'Montserrat_400Regular'}}>
                                        {`\u2022\u2022 ${data.mask}   ${capitalizeFirstLetterOfEveryWord(data.subtype)}`}
                                        </Text>
                                </View>
                            </View>
                        </CustomCard>
                    )
                })}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#F4F4F6',

    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
    scrollContainer: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#F4F4F6',
        paddingHorizontal: 25,
        paddingTop: 20
    },
});