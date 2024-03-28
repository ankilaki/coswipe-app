import React from 'react'
import { FlatList, SectionList, SectionListData, StyleSheet, Touchable, TouchableHighlight, TouchableOpacity, Image, ScrollView, Text, View } from 'react-native';
import { signOut } from 'firebase/auth';
import EditScreenInfo from '@/components/EditScreenInfo';
import { router } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Feather } from '@expo/vector-icons';
import CustomCard from '@/components/CustomCard';

export default function TabOneScreen() {

  const userData = useUserStore((state: any) => state.userData)
  const userId = useUserStore((state: any) => state.userId)
  const transactionData = useDataStore((state: any) => state.transactionData)
  const splitData = useDataStore((state: any) => state.splitData)
  const groupData = useDataStore((state: any) => state.groupData)

  const [formattedTransactionData, setFormattedTransactionData] = React.useState<Array<Object>>([])
  const [formattedSplitData, setFormattedSplitData] = React.useState<Array<Object>>([])
  const [type, setType] = React.useState<"TRANSACTIONS" | "SPLITS">("TRANSACTIONS")

  React.useEffect(() => {

    if (transactionData) {
      const values: Array<Object> = Object.values(transactionData)
      values.reverse()
      setFormattedTransactionData(values.slice(0, 4))
    }

  }, [transactionData])

  React.useEffect(() => {
    if (splitData) {
      setFormattedSplitData(Object.keys(splitData).slice(0, 4).map((splitId) => {
        return {
          splitId,
          ...splitData[splitId]
        }
      }))
    }
  }, [splitData])


  return (
    <View style={styles.container}>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={{ width: "100%", backgroundColor: 'transparent' }}>
          <View style={{ display: 'flex', width: '100%', marginTop: 20 }}>
          </View>
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceText}>{"$" + userData.balance}</Text>
          </View>
          <CustomCard>
            <View style={{ display: 'flex', width: '100%', backgroundColor: 'transparent' }}>
              <Text style={{ fontSize: 18, fontFamily: "Montserrat_600SemiBold" }}>Recent Activity</Text>
            </View>
            <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginVertical: 10, backgroundColor: 'transparent' }}>
              <TouchableOpacity
                onPress={() => setType("TRANSACTIONS")}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 10,
                  marginHorizontal: 10,
                  flex: 1,
                  borderRadius: 10,
                  backgroundColor: type == "TRANSACTIONS" ? '#E0D7FD' : '#FFFFFF'
                }}
              >
                <Text
                  style={{ fontFamily: 'Montserrat_400Regular' }}
                >
                  Transactions
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setType("SPLITS")}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 10,
                  marginHorizontal: 10,
                  flex: 1,
                  borderRadius: 10,
                  backgroundColor: type == "SPLITS" ? '#E0D7FD' : '#FFFFFF'
                }}
              >
                <Text
                  style={{ fontFamily: 'Montserrat_400Regular' }}
                >
                  Splits
                </Text>
              </TouchableOpacity>
            </View>
            {type == 'TRANSACTIONS' ? formattedTransactionData.map((item: any) => {


              return (
                <View // Parent
                  key={item.transaction_id}
                  style={{
                    // No backgroundColor
                    // shadowColor: 'darkgrey',
                    // shadowOffset: { width: 0, height: 1 },
                    // shadowOpacity: 0.8,
                    // shadowRadius: 1,
                    backgroundColor: 'transparent',
                    width: '100%',
                    marginVertical: 5,
                  }}
                >
                  <TouchableOpacity
                    style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden' }}
                    onPress={() => router.push(`/transactions/${item.transaction_id}`)}
                  >
                    <Image
                      style={{ height: 40, width: 40, marginHorizontal: 10, borderRadius: 10 }}
                      source={{
                        uri: item.logo_url ? item.logo_url : item.personal_finance_category_icon_url
                      }}
                    />
                    <View style={{ display: 'flex', height: '100%', paddingVertical: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                      <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexWrap: 'wrap' }}>
                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{item.merchant_name.substring(0, 15)}</Text>
                        <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>{item.date}</Text>
                      </View>
                      <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexGrow: 1, alignItems: 'flex-end', marginRight: 10 }}>
                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium' }}>{'$' + item.amount}</Text>

                      </View>
                    </View>

                  </TouchableOpacity>
                </View>
              )
            }) : (
              formattedSplitData.map((item: any) => {

                let amount = "";
                let color = 'black'
                if (userId == item.charger) {
                  const sum = item.charges.reduce((total: number, charge: any) => total + parseFloat(charge.amount), 0)
                  amount = `+$${sum}`
                  color = 'green'
                } else {

                  for (const charge of item.charges) {
                    if (charge.debitUserId == userId) {
                      amount = `-$${charge.amount}`
                    }
                  }
                  color = 'red'

                }

                return (
                  <View // Parent
                    key={item.splitId}
                    style={{
                      backgroundColor: 'transparent',
                      width: '100%',
                      marginVertical: 5,
                    }}
                  >
                    <TouchableOpacity
                      style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden' }}
                      onPress={() => router.push(`/splits/${item.splitId}`)}
                    >
                      <Image
                        style={{ height: 40, width: 40, marginHorizontal: 10, borderRadius: 10 }}
                        source={{
                          uri: item.transactionData.logo_url ? item.transactionData.logo_url : item.transactionData.personal_finance_category_icon_url
                        }}
                      />
                      <View style={{ display: 'flex', height: '100%', paddingVertical: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                        <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexWrap: 'wrap' }}>
                          <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{item.transactionData.merchant_name.substring(0, 15)}</Text>
                          <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>{item.groupId in groupData ? groupData[item.groupId].name : "Exited"}</Text>
                        </View>
                        <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexGrow: 1, alignItems: 'flex-end', marginRight: 10 }}>
                          <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium' }}>{'$' + item.transactionData.amount}</Text>
                          <Text style={{ fontSize: 16, fontFamily: 'Montserrat_400Regular', color: color }}>{amount}</Text>
                        </View>
                      </View>

                    </TouchableOpacity>
                  </View>
                )
              })
            )}
            {type == 'TRANSACTIONS' && formattedTransactionData.length == 0 ? (
              <>
                {!userData.card ? (
                  <>
                    <Text style={styles.infoText}>Add a card to start splitting your transactions.</Text>
                    <TouchableOpacity
                      style={{ width: '100%', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginVertical: 10 }}
                      onPress={() => {
                        router.navigate('/cards/addcardaccount')
                      }}
                    ><Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', color: '#7045F8' }}>Add Card</Text></TouchableOpacity>
                  </>

                ) : (
                  <>
                    <Text style={styles.infoText}>No Transactions</Text>
                  </>

                )

                }
              </>
            ) : (
              <>
                {type == 'TRANSACTIONS' && (
                  <TouchableOpacity
                    style={{ width: '100%', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginVertical: 10 }}
                    onPress={() => {
                      router.navigate('/transactions/')
                    }}
                  ><Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', color: '#7045F8' }}>See All</Text></TouchableOpacity>
                )}
              </>



            )}
            {type == 'SPLITS' && formattedSplitData.length == 0 ? (
              <Text style={styles.infoText}>No Splits</Text>
            ) : (
              <>
                {type == 'SPLITS' && (
                  <TouchableOpacity
                    style={{ width: '100%', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginVertical: 10 }}
                    onPress={() => {
                      router.navigate('/splits/')
                    }}
                  ><Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', color: '#7045F8' }}>See All</Text></TouchableOpacity>
                )}
              </>

            )}

          </CustomCard>



        </View>

      </ScrollView>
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
    marginBottom: 0,
    backgroundColor: '#F4F4F6'
  },
  scrollContainer: {
    flex: 1,
    flexDirection: 'column',
    flexGrow: 1,
    width: '100%'
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 10,
  },
  balanceContainer: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'transparent',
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
  infoText: {
    fontSize: 14,
    fontFamily: 'Montserrat_400Regular',
    color: 'black',
    marginVertical: 10
  }
});
