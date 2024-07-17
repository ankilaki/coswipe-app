import { useSession } from '@/components/providers/authcontext'
import { useAppUtilStore, useDataStore, useUserStore } from '@/store/store'
import { getItemData, setPushToken } from '@/util/apiFunctions'
import { Redirect, Slot, SplashScreen, Stack } from 'expo-router'
import auth from '@react-native-firebase/auth'
import firestore from '@react-native-firebase/firestore'
import React from 'react'
import { View, Image, AppState, Platform } from 'react-native'

import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { router } from 'expo-router'

function handleRegistrationError(errorMessage: string) {
    console.log(errorMessage);
    throw new Error(errorMessage);
}

async function registerForPushNotificationsAsync() {
    if (Platform.OS === 'android') {
        Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#FF231F7C',
        });
    }

    if (Device.isDevice) {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        Notifications.removePushTokenSubscription
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        console.log(finalStatus)
        if (finalStatus !== 'granted') {
            handleRegistrationError('Permission not granted to get push token for push notification!');
            return;
        }
        const projectId =
            Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
        if (!projectId) {
            handleRegistrationError('Project ID not found');
        }
        try {
            const pushTokenString = (
                await Notifications.getExpoPushTokenAsync({
                    projectId,
                })
            ).data;

            
            console.log("PUSH_TOKEN:" + pushTokenString);
            return pushTokenString;
        } catch (e: unknown) {
            handleRegistrationError(`${e}`);
        }
    } else {
        handleRegistrationError('Must use physical device for push notifications');
    }
}

export default function AuthenticatedAppLayout() {
    const userData = useUserStore((state: any) => state.userData)
    const [token, setToken] = useUserStore((state: any) => [state.token, state.setToken])
    const emailVerified = useUserStore((state: any) => state.emailVerified)
    const setTransactionData = useDataStore((state: any) => state.setTransactionData)
    const setitemData = useDataStore((state: any) => state.setitemData)
    const setGroupData = useDataStore((state: any) => state.setGroupData)
    const setSplitData = useDataStore((state: any) => state.setSplitData)
    const { userId, loading } = useSession();
    const [bankData, setBankData] = React.useState<any>()
    const [asyncLoading, setAsyncLoading] = React.useState(false);
    const [unsubscribeToData, setUnsubscribeToData] = useAppUtilStore((state: any) => [state.unsubscribeToData, state.setUnsubscribeToData])
    const [renewConnections, setRenewConnections] = React.useState(false)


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
            const unsubAppState = AppState.addEventListener('change', nextAppState => {
                if (nextAppState == 'active') {
                    const state: any = useAppUtilStore.getState()
                    if (state.unsubscribeToData) {
                        state.unsubscribeToData()
                    }
                    const currentUser = auth().currentUser
                    if (currentUser) {
                        currentUser.getIdToken(true).then((newToken) => {
                            setToken(newToken)
                        })
                        setRenewConnections(true)

                    }

                }
            })
            setRenewConnections(true)
            // Unsubscribe on unmount
            return () => {
                console.log("Unsubscribing to App State listener")
                unsubAppState.remove()
            }

        }

    }, [])

    React.useEffect(() => {

        if (!renewConnections) {
            return
        }
        const unsubCard = firestore().collection("Items").where('userId', '==', userId).onSnapshot(snap => {
            let transactions: any = {}
            let items: any = {}
            snap.forEach((doc) => {
                const data = doc.data();
                items[doc.id] = {
                    type: data.type,
                    accounts: data.accounts,
                    institution: data.institution
                }
                if (data) {
                    for (const transaction of data.transactions) {
                        if (!transaction.splitId) {
                            transactions[transaction.transaction_id] = { ...transaction, itemId: doc.id }
                        }
                    }
                }

            })
            setTransactionData(transactions)
            setitemData(items)
        })


        // Subscribe to Group Data
        const unsubGroups = firestore().collection("Groups").where('members', 'array-contains', userId).onSnapshot((snap) => {
            let groups: any = {}
            snap.forEach((doc) => {
                groups[doc.id] = doc.data()
            })
            setGroupData(groups)
        })

        // Subscribe to Split data
        const unsubSplits = firestore().collection('Splits').where(firestore.Filter.or(firestore.Filter("chargees", 'array-contains', userId), firestore.Filter("charger", "==", userId))).onSnapshot((snap) => {
            let splits: any = {}
            snap.forEach((doc) => {
                splits[doc.id] = doc.data()
            })
            setSplitData(splits)
        })
        console.log("Subscribed to data")
        function ret() {
            unsubCard()
            unsubGroups()
            unsubSplits()
            console.log("Unsubscribed to Data")
        }
        setUnsubscribeToData(() => ret())
        setRenewConnections(false)

    }, [renewConnections])

    const [notification, setNotification] = React.useState<Notifications.Notification | undefined>(
        undefined
    );
    const notificationListener = React.useRef<Notifications.Subscription>();
    const responseListener = React.useRef<Notifications.Subscription>();

    React.useEffect(() => {
        if (userId) {
            registerForPushNotificationsAsync().then(async (pushToken) => {
                if (pushToken && userData.pushToken != pushToken) {
                    console.log("Updating User Push token on server")
                    setPushToken(pushToken, token)
                }
                
            })

            Notifications.setNotificationHandler({
                handleNotification: async () => ({
                  shouldShowAlert: true,
                  shouldPlaySound: true,
                  shouldSetBadge: false,
                }),
              });

            notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
                const path = notification.request.content.data.path
                
            });

            responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
                const path = response.notification.request.content.data.path
                router.navigate(path)
            });

            return () => {
                notificationListener.current &&
                    Notifications.removeNotificationSubscription(notificationListener.current);
                responseListener.current &&
                    Notifications.removeNotificationSubscription(responseListener.current);
            };
        }

    }, [userId])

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
                <Stack.Screen name='create' options={{ headerShown: false, presentation: 'modal' }} />
            </Stack>
        )
    }



}