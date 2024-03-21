import React from 'react';
import { Feather } from '@expo/vector-icons';
import { Link, Tabs } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useDataStore, useUserStore } from '@/store/store';
import { router } from 'expo-router'
import { QuerySnapshot, collection, doc, onSnapshot, query, where, or, Query } from 'firebase/firestore';
import UserIcon from '@/components/UserIcon';
const { db } = require('@/firebaseConfig.native')

// You can explore the built-in icon families and icons on the web at https://iconhomes.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof Feather>['name'];
  color: string;
}) {
  return <Feather size={25} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {

  const userData = useUserStore((state: any) => state.userData)
  const userId = useUserStore((state: any) => state.userId)
  const setTransactionData = useDataStore((state: any) => state.setTransactionData)
  const setGroupData = useDataStore((state: any) => state.setGroupData)
  const setSplitData = useDataStore((state: any) => state.setSplitData)

  React.useEffect(() => {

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

  }, [])

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#7045F8',
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        tabBarShowLabel: false
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          headerTitle: () => (<></>),
          headerLeft: () => (
            <Text style={{ fontSize: 16, fontFamily: "Montserrat_400Regular", marginLeft: 15 }}>{`Welcome, ${userData.firstName}`}</Text>
          ),
          headerRight: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={{ justifyContent: 'center', alignItems: 'center', padding: 5, marginHorizontal: 10, height: 30, width: 30, borderRadius: 20, backgroundColor: '#E0D7FD' }}
                onPress={() => router.push('/account/')}
              >
                <UserIcon
                size={30}
                firstName={userData.firstName}
                lastName={userData.lastName}
                userId={userId}
              />
              </TouchableOpacity>

            </View>
          ),
          headerStyle: {
            backgroundColor: '#FFFFFF',
          }
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: 'Groups',
          tabBarIcon: ({ color }) => <TabBarIcon name="users" color={color} />,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="cards"
        options={{
          title: 'Cards',
          tabBarIcon: ({ color }) => <TabBarIcon name="credit-card" color={color} />,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
