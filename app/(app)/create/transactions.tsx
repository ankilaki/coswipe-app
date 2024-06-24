import CustomCard from '@/components/CustomCard'
import { useCreateStore, useDataStore, useUserStore } from '@/store/store'
import React from 'react'
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, RefreshControl, TouchableHighlight } from 'react-native'
import { router } from 'expo-router'
import { refreshCard } from '@/util/apiFunctions'
import ActionButton from '@/components/ActionButton'

export default function TransactionsScreen() {

    const [setTransactionId, setCardId] = useCreateStore((state: any) => [state.setTransactionId, state.setCardId])
    const transactionData = useDataStore((state: any) => state.transactionData)
    const itemData = useDataStore((state: any) => state.itemData)
    const [formattedTransactionData, setFormattedTransactionData] = React.useState<Array<Object>>([])
    const [refreshing, setRefreshing] = React.useState(false);
    const [userData, token] = useUserStore((state: any) => [state.userData, state.token])
    const [selectedAccount, setSelectedAccount] = React.useState<{ itemId: string, accountId: string } | null>(
        userData.bank ? { itemId: userData.bank, accountId: itemData[userData.bank].accounts[0].account_id } : null
    )
    const { clear, setType } = useCreateStore((state: any) => state)

    async function onRefresh() {
        if (selectedAccount?.itemId) {
            setRefreshing(true)
            await refreshCard(selectedAccount.itemId, token)
            setTimeout(function () {
                setRefreshing(false)
            }, 3000);
        }

    }

    React.useEffect(() => {

        if (transactionData) {
            const values: Array<Object> = Object.values(transactionData)
            values.sort((a: any, b: any) => {
                const d1 = new Date(a.authorized_datetime)
                const d2 = new Date(b.authorized_datetime)
                if (d1 > d2) return -1
                else if (d1 < d2) return 1
                else return 0
            })
            setFormattedTransactionData(values.filter((transaction: any) => {
                const itemCheck = transaction.itemId == selectedAccount?.itemId
                const accountCheck = transaction.account_id == selectedAccount?.accountId
                return itemCheck && accountCheck
            }))
        }

    }, [transactionData, selectedAccount])

    return (
        <View style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {/* <ActionButton label="New Cash Transaction" onPress={() => {
                    clear()
                    setType('cash')
                    router.navigate('/create/cash')

                }} soft /> */}
                <View style={{ width: '100%', backgroundColor: '#F4F4F6' }}>
                    <ScrollView horizontal contentContainerStyle={{backgroundColor: '#F4F4F6', paddingHorizontal: 20, paddingVertical: 5 }} showsHorizontalScrollIndicator={false}>
                        {Object.keys(itemData).map((itemId) => {

                            const data = itemData[itemId]

                            return (
                                <>
                                    {Object.values(data.accounts).map((accountData: any) => (
                                        <TouchableOpacity
                                            style={{
                                                backgroundColor: selectedAccount?.accountId == accountData.account_id && selectedAccount?.itemId == itemId ? '#E0D7FD' : 'white',
                                                borderRadius: 10,
                                                padding: 10,
                                                marginRight: 5,
                                                justifyContent: 'center',
                                                alignItems: 'center'
                                            }}
                                            onPress={() => setSelectedAccount({
                                                accountId: accountData.account_id, 
                                                itemId: itemId
                                            })}
                                        >
                                            <Text style={{ fontFamily: 'Montserrat_400Regular' }}>{`${accountData.name} \u2022\u2022${accountData.mask}`}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </>

                            )
                        })}
                    </ScrollView>
                </View>
                {formattedTransactionData.map((item: any) => {
                    return (
                        <TouchableOpacity
                            style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden', marginVertical: 10, paddingHorizontal: 20 }}
                            onPress={() => {
                                setTransactionId(item.transaction_id)
                                setCardId(selectedAccount?.itemId)
                                router.navigate('/create/group')
                            }}
                            key={item.transaction_id}
                        >
                            <Image
                                style={{ height: 40, width: 40, marginHorizontal: 10, borderRadius: 10 }}
                                source={{
                                    uri: item.logo_url ? item.logo_url : item.personal_finance_category_icon_url
                                }}
                            />
                            <View style={{ display: 'flex', height: '100%', paddingVertical: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexWrap: 'wrap' }}>
                                    <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{item.name.substring(0, 15)}</Text>
                                    <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>{item.date}</Text>
                                </View>
                                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexGrow: 1, alignItems: 'flex-end', marginRight: 10 }}>
                                    <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium' }}>{'$' + item.amount}</Text>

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
        alignItems: 'center',
        flexGrow: 1,
        backgroundColor: '#FFFFFF',
    },
})