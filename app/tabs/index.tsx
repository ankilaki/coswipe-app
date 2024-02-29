import React from 'react'
import { FlatList, SectionList, SectionListData, StyleSheet, Touchable, TouchableHighlight, TouchableOpacity, Image } from 'react-native';
import { signOut } from 'firebase/auth';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { router } from 'expo-router';
import { useUserStore } from '@/store/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import { QuerySnapshot, collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import { AntDesign } from '@expo/vector-icons';
const { auth, db } = require('@/firebaseConfig.native');

export default function TabOneScreen() {

  const userData = useUserStore((state: any) => state.userData)
  const userId = useUserStore((state: any) => state.userId)

  const [cardTransactions, setCardTransactions] = React.useState<Array<Object>>([])

  React.useEffect(() => {

    // subscribe to splits
    // const splits = []
    // const q = query(collection(db, "Splits"), where('chargees', 'array-contains', userId))
    // const unsubSplits = onSnapshot(q, (snap: QuerySnapshot) => {

    // })

    // subscribe to item doc
    const unsubItem = onSnapshot(doc(db, 'Items', userData.card), {}, async (doc) => {
      const data = doc.data();
      const updatedCardTransactions = []
      if (data) {
        for (const transaction of data.transactions) {
          if (!transaction.splitId) {
            updatedCardTransactions.push(transaction)
          }

        }
      }
      setCardTransactions(updatedCardTransactions)
    })
    // return unsubscribe to both

    return unsubItem
  }, [])


  return (
    <View style={styles.container}>
      <SafeAreaView/>

      <FlatList
        data={cardTransactions}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={{ display: 'flex', width: '100%', marginTop: 20 }}>
            </View>
            <View style={styles.balanceContainer}>
              <Text style={styles.balanceText}>{"$" + userData.balance}</Text>
            </View>
            <View style={{ display: 'flex', width: '100%', marginTop: 20 }}>
              <Text style={{ fontSize: 20, fontFamily: "Montserrat_700Bold" }}>Activity</Text>
            </View>
            <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

          </View>}
        renderItem={({ item }: any) => {


          return (
            <TouchableOpacity
              style={{ display: 'flex', height: 85, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#F4F4F4', marginVertical: 10, alignItems: 'center', flex: 1, overflow: 'hidden' }}

            >
              <Image
                style={{ height: 65, width: 65, marginHorizontal: 10 }}
                source={{
                  uri: item.logo_url ? item.logo_url : item.personal_finance_category_icon_url
                }}
              />
              <View style={{ display: 'flex', height: '100%', paddingVertical: 10, backgroundColor: '#F4F4F4', flexDirection: 'row', flexGrow: 1 }}>
                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#F4F4F4', flexWrap: 'wrap' }}>
                  <Text style={{ fontSize: 20, fontFamily: 'Montserrat_700Bold', flexWrap: 'wrap', flexGrow: 1 }}>{item.merchant_name.substring(0, 15)}</Text>
                  <Text style={{ fontSize: 16, fontFamily: 'Montserrat_400Regular' }}>Me</Text>
                </View>
                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#F4F4F4', flexGrow: 1, alignItems: 'flex-end', marginRight: 10 }}>
                  <Text style={{ fontSize: 20, fontFamily: 'Montserrat_700Bold' }}>{'$' + item.amount}</Text>
                </View>
                <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: '#F4F4F4', paddingRight: 10 }}>
                  <AntDesign name="right" size={20} color="black" />
                </View>
              </View>

            </TouchableOpacity>
          )
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: 25,
    paddingRight: 25,
    paddingBottom: 0,
    marginBottom: 0 
  },
  balanceContainer: {
    display: 'flex',
    alignItems: 'center',

    marginTop: 40,
    marginBottom: 40,
    width: '100%'
  },
  balanceText: {
    fontSize: 40,
    fontFamily: 'Montserrat_700Bold'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 2,
    height: 1,
    width: '100%',
  },
});
