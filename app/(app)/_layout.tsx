import { useSession } from '@/components/providers/authcontext'
import { useDataStore, useUserStore } from '@/store/store'
import { getItemData } from '@/util/apiFunctions'
import { Redirect, Slot, SplashScreen, Stack } from 'expo-router'
import { QuerySnapshot, and, collection, doc, getFirestore, onSnapshot, or, query, where } from 'firebase/firestore'
import React from 'react'
import { View, Image } from 'react-native'

const db = getFirestore()
export default function AuthenticatedAppLayout() {
    const userData = useUserStore((state: any) => state.userData)
    const token = useUserStore((state: any) => state.token)
    const emailVerified = useUserStore((state: any) => state.emailVerified)
    const setTransactionData = useDataStore((state: any) => state.setTransactionData)
    const setGroupData = useDataStore((state: any) => state.setGroupData)
    const setSplitData = useDataStore((state: any) => state.setSplitData)
    const { userId, loading } = useSession();
    const [bankData, setBankData] = React.useState<any>()
    const [asyncLoading, setAsyncLoading] = React.useState(false);

    React.useEffect(() => {
        async function doEffect() {
            if (userData && userData.bank) {
                setAsyncLoading(true)
                try {
                    
                    const data = await getItemData(userData.bank, token)
                    console.log(data)
                    setBankData(data)
                    

                } catch (error) {
                    console.error(error)
                }
                setAsyncLoading(false)
                
            }

        }
        doEffect()
        if (userId) {
            console.log("Subscribing to Data")
            // Subscribe to Transaction data
            // let unsubItem: any = () => null
            // if (userData.card) {
            //     unsubItem = onSnapshot(doc(db, 'Items', userData.card), {}, async (doc) => {
            //         const data = doc.data();
            //         const updatedCardTransactions = []
            //         let transactions: any = {}
            //         if (data) {
            //             for (const transaction of data.transactions) {
            //                 if (!transaction.splitId) {
            //                     updatedCardTransactions.push(transaction)
            //                     transactions[transaction.transaction_id] = transaction
            //                 }

            //             }
            //         }
            //         setTransactionData(transactions)
            //     })

            // }

            const cardQuery = query(collection(db, "Items"), and(where('userId', '==', userId), where('type', '==', 'card')))
            const unsubCard = onSnapshot(cardQuery, (snap: QuerySnapshot) => {
                snap.forEach((doc) => {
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
            })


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
                console.log("Unsubscribing to Data")
                unsubCard()
                unsubGroups()
                unsubSplits()
            }

        }

    }, [])

    if (loading || asyncLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#7045F8' }}>
                <Image source={require('@/assets/images/splash.png')} style={{ flex: 1 }} resizeMode='cover' />
            </View>
        )
    }
    if (!userId) {
        return <Redirect href='/entry' />
    } else if (!emailVerified) {
        return (
            <Redirect href={"/(prereqs)/emailverification"} />
        )
    } else if (!userData.acceptedTerms) {
        return (
            <Redirect href={"/(prereqs)/terms"} />
        )
    }
    else if (!userData.bank) {
        return (
            <Redirect href={"/(prereqs)/bankaccount"} />
        )
    } else if (bankData && !bankData.authorization) {
        return (
            <Redirect href={"/(prereqs)/authorization"} />
        )
    } else {
        return (
            <Stack>
                <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
                <Stack.Screen name='account' options={{ headerShown: false, presentation: 'modal' }} />
                <Stack.Screen name='splits' options={{ headerShown: false }} />
                <Stack.Screen name='transactions' options={{ headerShown: false }} />
            </Stack>
        )
    }



}