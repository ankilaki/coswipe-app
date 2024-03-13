import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import { getUserData } from '@/util/apiFunctions';
import { AntDesign } from '@expo/vector-icons';
import { router } from 'expo-router';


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
            <SafeAreaView style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText}>{groupData.name}</Text>
                </View>
            </SafeAreaView>
            {loading ? (
                <View style={{ ...styles.infoContainer, alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>
            ) : (
                <>

                    <ScrollView contentContainerStyle={styles.infoContainer}>

                        <View style={{ flexDirection: 'row', marginVertical: 10, justifyContent: 'center', width: '100%', }}>
                            <View // Parent
                                style={{
                                    // No backgroundColor
                                    shadowColor: 'darkgrey',
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.8,
                                    shadowRadius: 1,
                                    backgroundColor: 'transparent',
                                    marginRight: 10,
                                    width: '60%'
                                }}
                            >
                                <View style={{ flexDirection: 'column', borderRadius: 10, backgroundColor: '#FBFBFB', padding: 10, }}>
                                    <Text style={styles.cardHeaderText}>Usage</Text>
                                    <View style={{ flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center', marginVertical: 10 }}>
                                        <View style={{ flexDirection: 'row', width: '100%' }}>
                                            <View style={{ flexDirection: 'row-reverse', width: `${Math.max(groupData.totalCharge / groupData.limit * 100, 5)}%` }}>
                                                <Text style={styles.descriptionText}>{'$' + groupData.totalCharge}</Text>
                                            </View>

                                        </View>
                                        <View style={{ height: 20, width: '100%', borderRadius: 10, backgroundColor: '#E3E3E3', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                                            <View style={{ backgroundColor: '#63BB30', borderRadius: 10, width: `${Math.max(groupData.totalCharge / groupData.limit * 100, 5)}%`, height: 18, flexDirection: 'row-reverse' }} >

                                            </View>
                                        </View>
                                        <View style={{ flexDirection: 'row-reverse', width: '100%' }}>
                                            <Text style={styles.descriptionText}>{'$' + groupData.limit}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View // Parent
                                style={{
                                    // No backgroundColor
                                    flex: 1,
                                    shadowColor: 'darkgrey',
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.8,
                                    shadowRadius: 1,
                                    backgroundColor: 'transparent',
                                }}
                            >
                            <TouchableOpacity
                                style={{
                                    flexDirection: 'column',
                                    flex: 1,
                                    padding: 10,
                                    borderRadius: 10,
                                    backgroundColor: '#FBFBFB'
                                }}
                                onPress={() => router.push(`/tabs/groups/${id}/members`)}
                            >
                                <Text style={styles.cardHeaderText}>
                                    Members
                                </Text>
                                <View style={{ flexDirection: 'row', width: '100%', flexWrap: 'wrap', marginVertical: 10 }}>
                                    {Object.values(membersData).map((member: any) => (
                                        <View style={{ justifyContent: 'center', alignItems: 'center', width: '50%', marginVertical: 5 }} key={member.memberId}>
                                            <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <Text style={styles.subtitleText}>{member.firstName.charAt(0).toUpperCase() + member.lastName.charAt(0).toUpperCase()}</Text>
                                            </View>
                                        </View>
                                    ))}
                                </View>

                            </TouchableOpacity>
                            </View>

                        </View>
                        <View style={{ width: '100%', marginBottom: 5, marginTop: 20 }}>
                            <Text style={{ fontSize: 20, fontFamily: "Montserrat_700Bold" }}>Activity</Text>
                        </View>

                        <View style={styles.separator} ></View>

                        {Object.values(splitData).map((split: any) => {

                            const chargerData = membersData[split.charger]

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
                                            <Image
                                                style={{ height: 40, width: 40, margin: 10, borderRadius: 10 }}
                                                source={{
                                                    uri: split.transactionData.logo_url ? split.transactionData.logo_url : split.transactionData.personal_finance_category_icon_url
                                                }} />
                                            <Text style={{ ...styles.splitText, flexWrap: 'wrap', maxWidth: 150 }}>{split.transactionData.merchant_name}</Text>

                                        </View>
                                        <View>
                                            <View style={{ height: 40, width: 40, borderRadius: 40, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <Text style={styles.subtitleText}>{chargerData.firstName.charAt(0).toUpperCase() + chargerData.lastName.charAt(0).toUpperCase()}</Text>
                                            </View>

                                        </View>

                                        <View style={{ flexDirection: 'row', justifyContent: "flex-end", alignItems: 'center', width: 100 }}>
                                            <Text style={{ ...styles.splitText, marginRight: 5 }}>{"$" + split.amount}</Text>
                                            <AntDesign name="right" size={15} color="black" />
                                        </View>

                                    </TouchableOpacity>
                                    <View style={styles.separator} key={`key${split.timestamp}`} />
                                </>
                            )
                        })}

                    </ScrollView>
                </>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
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
        marginBottom: 10
    },
    descriptionText: {
        fontFamily: "Montserrat_400Regular",
        fontSize: 14,
        color: 'black',
    },
    splitText: {
        fontFamily: 'Montserrat_600SemiBold',
        fontSize: 18,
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