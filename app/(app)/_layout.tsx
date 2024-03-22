import { useSession } from '@/components/providers/authcontext'
import { useDataStore, useUserStore } from '@/store/store'
import { Redirect, Slot, SplashScreen, Stack } from 'expo-router'
import { QuerySnapshot, collection, doc, getFirestore, onSnapshot, or, query, where } from 'firebase/firestore'
import React from 'react'
import { View, Image } from 'react-native'

const db = getFirestore()
export default function AuthenticatedAppLayout() {
    const userData = useUserStore((state: any) => state.userData)
    const setTransactionData = useDataStore((state: any) => state.setTransactionData)
    const setGroupData = useDataStore((state: any) => state.setGroupData)
    const setSplitData = useDataStore((state: any) => state.setSplitData)
    const { userId, loading } = useSession();

    React.useEffect(() => {
        if (userId) {
            // Subscribe to Transaction data
            let unsubItem: any = () => null
            if (userData.card) {
                unsubItem = onSnapshot(doc(db, 'Items', userData.card), {}, async (doc) => {
                    const data = doc.data();
                    const updatedCardTransactions = []
                    let transactions: any = {}
                    if (data) {
                        for (const transaction of data.transactions) {
                            if (!transaction.splitId) {
                                updatedCardTransactions.push(transaction)
                                transactions[transaction.transaction_id] = transaction
                            }

                        }
                    }
                    setTransactionData(transactions)
                })

            }


            // Subscribe to Group Data
            const groupQuery = query(collection(db, "Groups"), where('members', 'array-contains', userId))
            const unsubGroups = onSnapshot(groupQuery, (snap: QuerySnapshot) => {
                let groups: any = {}
                snap.forEach((doc) => {
                    groups[doc.id] = doc.data()
                })
                setGroupData(groups)
            })

            // Subscribe to Split data
            const splitQuery = query(collection(db, 'Splits'), or(where("chargees", 'array-contains', userId), where("charger", "==", userId)))
            const unsubSplits = onSnapshot(splitQuery, (snap: QuerySnapshot) => {
                let splits: any = {}
                snap.forEach((doc) => {
                    splits[doc.id] = doc.data()
                })
                setSplitData(splits)
            })

            // Unsubscribe on unmount
            return () => {
                unsubItem()
                unsubGroups()
                unsubSplits()
            }

        }


    }, [])

    if (loading) {
        return (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#7045F8'}}>
                <Image source={require('@/assets/images/splash.png')} style={{flex: 1}} resizeMode='cover'/>
            </View>
        )
    }
    if (!userId) {
        return <Redirect href='/entry' />
    } else {
        return (
        <Stack>
            <Stack.Screen name='(tabs)' options={{headerShown: false}}/>
            <Stack.Screen name='account' options={{headerShown: false, presentation: 'modal'}}/>
            <Stack.Screen name='splits' options={{headerShown: false}}/>
            <Stack.Screen name='transactions' options={{headerShown: false}}/>

        </Stack>
        )
    }



}