import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, Tabs } from 'expo-router';
import { Pressable } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useDataStore, useUserStore } from '@/store/store';
import { router } from 'expo-router'
import { QuerySnapshot, collection, doc, onSnapshot, query, where, or, Query } from 'firebase/firestore';
const { db } = require('@/firebaseConfig.native')

// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const userData = useUserStore((state: any) => state.userData)
  const userId = useUserStore((state:any) => state.userId)
  const setTransactionData = useDataStore((state:any) => state.setTransactionData)
  const setGroupData = useDataStore((state:any) => state.setGroupData)
  const setSplitData = useDataStore((state:any) => state.setSplitData)

  React.useEffect(() => {

    // Subscribe to Transaction data
    const unsubItem = onSnapshot(doc(db, 'Items', userData.card), {}, async (doc) => {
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
      console.log(transactions)
      setTransactionData(transactions)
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
      console.log(splits)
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
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tab One',
          tabBarIcon: ({ color }) => <TabBarIcon name="code" color={color} />,
          headerRight: () => (
            <Link href="/modal" asChild>
              <Pressable>
                {({ pressed }) => (
                  <FontAwesome
                    name="info-circle"
                    size={25}
                    color={Colors[colorScheme ?? 'light'].text}
                    style={{ marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Tab Two',
          tabBarIcon: ({ color }) => <TabBarIcon name="code" color={color} />,
        }}
      />
    </Tabs>
  );
}
