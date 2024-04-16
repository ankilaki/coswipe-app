import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import { deactivateGroup, getUserData, leaveGroup } from '@/util/apiFunctions';
import { AntDesign, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import UserIcon from '@/components/UserIcon';
import CustomCard from '@/components/CustomCard';
import ActionButton from '@/components/ActionButton';


export default function GroupIdScreen() {
    const { id } = useLocalSearchParams<any>()

    const splitData = useDataStore((state: any) => {
        const filteredData: any = {}
        for (const splitId of Object.keys(state.splitData)) {
            if (state.splitData[splitId].groupId == id) {
                filteredData[splitId] = { ...state.splitData[splitId], splitId }
            }
        }
        return filteredData
    })
    const groupData = useDataStore((state: any) => state.groupData[id])
    const token = useUserStore((state: any) => state.token)
    const [membersData, setMembersData] = React.useState<any>({})
    const [loading, setLoading] = React.useState(true)
    const userId = useUserStore((state: any) => state.userId)

    React.useEffect(() => {
        async function doEffect() {
            setLoading(true)
            const temp: any = {}
            for (const member of groupData.members) {
                temp[member] = await getUserData(member, token)
            }
            setMembersData(temp)
            setLoading(false)
        }

        doEffect()

    }, [])


    return (
        <View style={styles.container}>
            {loading ? (
                <View style={{ ...styles.infoContainer, alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>
            ) : (
                <>

                    <ScrollView contentContainerStyle={styles.infoContainer}>
                        <View style={{ flexDirection: 'row', width: '100%' }}>
                            <View style={{ width: '60%' }}>
                                <CustomCard>
                                    <Text style={{ width: '100%', fontFamily: 'Montserrat_400Regular', fontSize: 16 }}>
                                        Status:
                                        <Text style={{ color: '#7045F8' }}>
                                            {` ${groupData.active ? "Active" : "Archived"}`}
                                        </Text>
                                    </Text>
                                    <Text style={{ width: '100%', fontFamily: 'Montserrat_400Regular', fontSize: 16 }}>
                                        Limit:
                                        <Text style={{ color: '#7045F8' }}>
                                            {` ${groupData.monthly ? "Monthly" : "One-Time"}`}
                                        </Text>
                                    </Text>
                                    <Text style={{ width: '100%', fontFamily: 'Montserrat_400Regular', fontSize: 16 }}>
                                        Chargers:
                                        <Text style={{ color: '#7045F8' }}>
                                            {` ${groupData.onlyAdminCharges ? "Admins" : "Everyone"}`}
                                        </Text>
                                    </Text>
                                </CustomCard>
                            </View>
                            <View style={{ flex: 1, marginLeft: 10, }}>
                                <CustomCard borderless>
                                    <TouchableOpacity
                                        style={{
                                            flexDirection: 'column',
                                            borderRadius: 10,
                                            width: '100%', flex: 1,
                                            padding: 10
                                        }}
                                        onPress={() => router.push(`/groups/${id}/members`)}
                                    >
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', flex: 1, justifyContent: 'space-around' }}>
                                            {Object.keys(membersData).slice(0, 4).map((member: string) => {
                                                const data = membersData[member]
                                                return (
                                                    <View style={{ justifyContent: 'center', alignItems: 'center', margin: 5 }} key={member}>
                                                        <UserIcon size={40} firstName={data.firstName} lastName={data.lastName} userId={member} />
                                                    </View>
                                                )
                                            })}

                                        </View>

                                    </TouchableOpacity>

                                </CustomCard>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', width: '100%' }}>
                            <CustomCard>
                                <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', }}>
                                    <View style={{ flexDirection: 'row', width: '100%' }}>
                                        <View style={{ flexDirection: 'row-reverse', width: `${Math.max(groupData.totalCharge / groupData.limit * 100, 10)}%` }}>
                                            <Text style={styles.descriptionText}>{'$' + groupData.totalCharge}</Text>
                                        </View>

                                    </View>
                                    <View style={{ height: 20, width: '100%', borderRadius: 10, backgroundColor: '#E3E3E3', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', overflow: 'hidden' }}>
                                        <View style={{ backgroundColor: '#E0D7FD', borderRadius: 10, width: `${groupData.totalCharge / groupData.limit * 100}%`, height: 18, flexDirection: 'row-reverse' }} >

                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row-reverse', width: '100%' }}>
                                        <Text style={styles.descriptionText}>{'$' + groupData.limit}</Text>
                                    </View>
                                </View>
                            </CustomCard>
                        </View>
                        <View style={{ width: '100%', marginBottom: 5, marginTop: 20 }}>
                            <Text style={{ fontSize: 18, fontFamily: "Montserrat_700Bold" }}>Activity</Text>
                        </View>

                        {Object.values(splitData).map((split: any) => {



                            return (
                                <>
                                    <TouchableOpacity
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            width: '100%',
                                            justifyContent: 'space-between',
                                            overflow: 'hidden',
                                            marginVertical: 2,
                                            borderRadius: 10
                                        }}
                                        key={split.timestamp}
                                        onPress={() => router.push(`/splits/${split.splitId}`)}
                                    >
                                        <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', flex: 1, marginRight: 5 }}>
                                            {split.transactionData.logo_url || split.transactionData.personal_finance_category_icon_url ? (
                                                <Image
                                                    style={{ height: 40, width: 40, margin: 10, borderRadius: 10 }}
                                                    source={{
                                                        uri: split.transactionData.logo_url ? split.transactionData.logo_url : split.transactionData.personal_finance_category_icon_url
                                                    }}
                                                />
                                            ) : (
                                                <View style={{ height: 40, width: 40, justifyContent: 'center', alignItems: 'center', marginHorizontal: 10 }}>
                                                    <Feather name='dollar-sign' size={30} color='black' />
                                                </View>

                                            )}
                                            <Text style={{ ...styles.splitText, flexWrap: 'wrap', maxWidth: 150 }}>{split.transactionData.merchant_name}</Text>

                                        </View>
                                        <View>
                                            <UserIcon size={40} userId={split.charger} />

                                        </View>

                                        <View style={{ flexDirection: 'row', justifyContent: "flex-end", alignItems: 'center', width: 100 }}>
                                            <Text style={{ ...styles.splitText, marginRight: 5 }}>{"$" + split.amount}</Text>
                                            <Feather name="chevron-right" size={20} color="black" />
                                        </View>

                                    </TouchableOpacity>
                                </>
                            )
                        })}
                        <View style={styles.separator} />
                        <View style={{ height: 30 }} />
                        {groupData.active && (
                            <>

                                {userId == groupData.owner ? (
                                    <ActionButton label='Deactivate' soft={true} onPress={async () => {
                                        setLoading(true)
                                        await deactivateGroup(id, token)
                                        setLoading(false)
                                    }} />
                                ) : (
                                    <ActionButton label='Leave' soft={true} onPress={async () => {
                                        setLoading(true)
                                        await leaveGroup(id, token)
                                        router.navigate('/groups/')
                                        setLoading(false)
                                    }} />
                                )}
                            </>
                        )}


                    </ScrollView>
                </>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F4F6',
    },
    header: {
        backgroundColor: '#FBFBFB',
        width: '100%',
        padding: 20,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    titleContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        margin: 10
    },
    titleText: {
        color: 'black',
        fontSize: 28,
        fontFamily: 'Montserrat_700Bold'
    },
    subtitleText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Montserrat_700Bold'
    },
    infoContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        flexGrow: 1,
        backgroundColor: '#F4F4F6'
    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    },
    cardHeaderText: {
        fontFamily: 'Montserrat_600SemiBold',
        fontSize: 18,
        color: 'black',
        marginBottom: 10, width: '100%'
    },
    descriptionText: {
        fontFamily: "Montserrat_400Regular",
        fontSize: 14,
        color: 'black',
    },
    splitText: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 16,
        color: 'black'
    },
    detailsContainer: {
        width: '100%',
        borderRadius: 10,
        backgroundColor: '#FBFBFB',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        marginVertical: 10

    },

})