import React, { Dispatch, SetStateAction } from 'react'
import { FlatList, SectionList, SectionListData, StyleSheet, Touchable, TouchableHighlight, TouchableOpacity, Image, ScrollView, Text, View, Modal, ActivityIndicator } from 'react-native';
import { Redirect, router } from 'expo-router';
import { useDataStore, usePersistStore, useUserStore } from '@/store/store';
import { AntDesign, Feather } from '@expo/vector-icons';
import CustomCard from '@/components/CustomCard';
import ActionButton from '@/components/ActionButton';
import { transfer } from '@/util/apiFunctions';
import { AxiosError } from 'axios';
import OnboardingModal from '@/components/modals/OnboardingModal';

export default function TabOneScreen() {

  const userData = useUserStore((state: any) => state.userData)
  const userId = useUserStore((state: any) => state.userId)
  const transactionData = useDataStore((state: any) => state.transactionData)
  const splitData = useDataStore((state: any) => state.splitData)
  const groupData = useDataStore((state: any) => state.groupData)
  const onboarded = usePersistStore((state: any) => state.onboarded)

  const [formattedTransactionData, setFormattedTransactionData] = React.useState<Array<Object>>([])
  const [formattedSplitData, setFormattedSplitData] = React.useState<Array<Object>>([])
  const [type, setType] = React.useState<"TRANSACTIONS" | "SPLITS">("TRANSACTIONS")
  const [transferModalVisible, setTransferModalVisible] = React.useState(false)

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
      setFormattedTransactionData(values.slice(0, 4))
    }

  }, [transactionData])

  React.useEffect(() => {
    if (splitData) {
      const formatted = Object.keys(splitData).map((splitId) => {
        return {
          splitId,
          ...splitData[splitId]
        }
      })
      formatted.sort((a: any, b: any) => b.timestamp - a.timestamp)
      setFormattedSplitData(formatted.slice(0, 4))
    }
  }, [splitData])

  return (
    <View style={styles.container}>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={{ width: "100%", backgroundColor: 'transparent' }}>
          <View style={{ display: 'flex', width: '100%', marginTop: 20 }}>
          </View>
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceText}>{"$" + userData.balance.toFixed(2)}</Text>
            <View style={{ flexDirection: 'row', width: '100%', marginTop: 10, justifyContent: 'center' }}>
              <TouchableOpacity style={{}} onPress={() => router.navigate("/create")}>
                <CustomCard borderless>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, padding: 15, backgroundColor: '#E0D7FD', borderRadius: 10 }}>
                    <Feather name='plus' color='black' size={16} />
                    <Text style={{ fontFamily: 'Montserrat_400Regular', marginLeft: 5 }}>New Split</Text>

                  </View>

                </CustomCard>
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: 10 }} onPress={() => setTransferModalVisible(true)}>
                <CustomCard>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Feather name='repeat' color='black' size={16} />
                    <Text style={{ fontFamily: 'Montserrat_400Regular', marginLeft: 5 }}>Transfer</Text>

                  </View>
                </CustomCard>
              </TouchableOpacity>
            </View>
          </View>

          <TransferModal visible={transferModalVisible} setVisible={setTransferModalVisible} />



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
                  borderColor: type == "TRANSACTIONS" ? '#E0D7FD' : '#FFFFFF',
                  borderWidth: 2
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
                  borderColor: type == "SPLITS" ? '#E0D7FD' : '#FFFFFF',
                  borderWidth: 2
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
                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{item.name.substring(0, 15)}</Text>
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
                      amount = `-$${parseFloat(charge.amount).toFixed(2)}`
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
                          <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{item.transactionData.name.substring(0, 15)}</Text>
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
                  </View>
                )
              })
            )}
            {type == 'TRANSACTIONS' && formattedTransactionData.length == 0 ? (
              <>
                {userData.card.length == 0 ? (
                  <>
                    <Text style={styles.infoText}>Add a card to start splitting your card transactions.</Text>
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
          <TouchableOpacity onPress={() => router.navigate("/splits/lajsdflkajsdflkj")}>
            <Text>Test</Text>
          </TouchableOpacity>



        </View>

      </ScrollView>
      <OnboardingModal />
    </View>
  );
}

type TransferModalProps = {
  visible: boolean
  setVisible: Dispatch<SetStateAction<boolean>>
}
function TransferModal(props: TransferModalProps) {

  const [loading, setLoading] = React.useState(false)
  const token = useUserStore((state: any) => state.token)

  async function handlePress() {
    setLoading(true)
    try {
      await transfer(token)
    } catch (error: any) {
      alert(error.response.data)
    }
    setLoading(false)
    props.setVisible(false)
  }

  return (
    <Modal animationType='slide' visible={props.visible} transparent={true}>
      <View
        style={{
          height: '45%',
          marginTop: 'auto',
          shadowColor: 'darkgrey',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.8,
          shadowRadius: 2,
          backgroundColor: 'transparent',
          width: '100%',
        }}>
        <View style={{ flex: 1, backgroundColor: 'white', borderRadius: 10 }}>
          <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15 }}>
            <Feather name='x' size={20} color="white" />
            <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16 }}>Transfer</Text>
            <TouchableOpacity onPress={() => props.setVisible(false)}>
              <Feather name='x' size={20} color="black" />
            </TouchableOpacity>

          </View>
          <View style={{ height: 1, backgroundColor: 'lightgrey' }} />
          <View style={{ flex: 1, alignItems: 'center', marginBottom: 30, padding: 15 }}>
            {loading ? (
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <ActivityIndicator size="large" color="#7045F8" />
              </View>
            ) : (
              <>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 18, marginBottom: 5 }}>Are you sure you want to transfer?</Text>
                  <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 14, marginBottom: 30 }}>Your CoSwipe balance can be used to pay for future splits you take part in</Text>
                  <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 14 }}>Transferring funds will credit your connected bank account with your CoSwipe balance typically in 5-7 business days</Text>
                </View>
                <ActionButton label='Transfer' onPress={() => handlePress()} />
              </>
            )}


          </View>
        </View>

      </View>

    </Modal>
  )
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
    marginBottom: 30,
    width: '100%'
  },
  balanceText: {
    fontSize: 40,
    fontFamily: 'Montserrat_500Medium'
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
