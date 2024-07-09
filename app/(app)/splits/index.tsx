import CustomCard from '@/components/CustomCard'
import { useDataStore, useUserStore } from '@/store/store'
import React from 'react'
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native'
import { router } from 'expo-router'
import { Feather } from '@expo/vector-icons'

export default function SplitsScreen() {


    const splitData = useDataStore((state: any) => state.splitData)
    const [formattedSplitData, setFormattedSplitData] = React.useState<Array<Object>>([])
    const userId = useUserStore((state: any) => state.userId)
    const groupData = useDataStore((state: any) => state.groupData)

    React.useEffect(() => {
        if (splitData) {
            const formatted = Object.keys(splitData).map((splitId) => {
                return {
                    splitId,
                    ...splitData[splitId]
                }
            })
            formatted.sort((a: any, b: any) => b.timestamp - a.timestamp)
            setFormattedSplitData(formatted)
        }
    }, [splitData])

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {formattedSplitData.map((item: any) => {

                    let amount = "";
                    let color = 'black'
                    if (userId == item.charger) {
                        const sum = item.charges.reduce((total: number, charge: any) => total + parseFloat(charge.amount), 0)
                        amount = `+$${sum.toFixed(2)}`
                        color = 'green'
                    } else {

                        for (const charge of item.charges) {
                            if (charge.debitUserId == userId) {
                                amount = `-$${charge.amount.toFixed(2)}`
                            }
                        }
                        color = 'red'

                    }

                    return (
                        <TouchableOpacity
                            style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden', marginVertical: 10 }}
                            onPress={() => router.push(`/splits/${item.splitId}`)}
                            key={item.splitId}
                        >
                            {item.transactionData.logo_url || item.transactionData.personal_finance_category_icon_url ? (
                                <Image
                                    style={{ height: 40, width: 40, marginHorizontal: 10, borderRadius: 10 }}
                                    source={{
                                        uri: item.transactionData.logo_url ? item.transactionData.logo_url : item.transactionData.personal_finance_category_icon_url
                                    }}
                                />
                            ) : (
                                <View style={{ height: 40, width: 40, justifyContent: 'center', alignItems: 'center', marginHorizontal: 10 }}>
                                    <Feather name='dollar-sign' size={40} color='black' />
                                </View>

                            )}
                            <View style={{ display: 'flex', height: '100%', paddingVertical: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexWrap: 'wrap' }}>
                                    <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{item.transactionData.name.substring(0, 20)}</Text>
                                    <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>{item.groupId in groupData ? groupData[item.groupId].name : "Exited"}</Text>
                                </View>
                                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexGrow: 1, alignItems: 'flex-end', marginRight: 10 }}>
                                    <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium' }}>{'$' + parseFloat(item.amount).toFixed(2)}</Text>
                                    {item.undo ? (
                                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_400Regular', color: 'black' }}>{"Undone"}</Text>
                                    ) : (
                                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_400Regular', color: color }}>{amount}</Text>
                                    )}

                                </View>
                            </View>

                        </TouchableOpacity>
                    )
                })}
                <CustomCard borderless>
                    <TouchableOpacity>

                    </TouchableOpacity>
                </CustomCard>

            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        flexGrow: 1,
        backgroundColor: '#FFFFFF',
    },
})