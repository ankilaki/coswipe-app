import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, View, Text, ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useDataStore, useUserStore } from '@/store/store';
import { getUserData } from '@/util/apiFunctions';

export default function GroupsMembersScreen() {
    const { id } = useLocalSearchParams<any>()

    const [loading, setLoading] = React.useState(true)
    const groupData = useDataStore((state: any) => state.groupData[id])
    const token = useUserStore((state: any) => state.token)
    const [membersData, setMembersData] = React.useState<any>({})
    const [invitedData, setInvitedData] = React.useState<any>({})

    React.useEffect(() => {
        async function doEffect() {
            setLoading(true)
            const temp: any = {}
            await Promise.all(groupData.members.map((member: any) => {
                return getUserData(member, token).then((data) => {
                    console.log(data)
                    temp[member] = data
                })
            }))
            setMembersData(temp)
            const temp2: any = {}
            await Promise.all(groupData.invited.map(async (invitedId: any) => {
                return await getUserData(invitedId, token).then((data) => {
                    temp2[invitedId] = data
                })
            }))
            setInvitedData(temp2)
            setLoading(false)
            console.log(membersData)
            console.log(invitedData)
        }

        doEffect()

    }, [])

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText}>{"Members"}</Text>
                    <TouchableOpacity
                        onPress={() => router.navigate(`/tabs/groups/${id}/addmembers`)}
                        style={{ height: 35, width: 35, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: "#E3E3E3" }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: "600" }}>+</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
            {loading ? (
                <View style={{ ...styles.infoContainer, alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>
            ) : (
                <>

                    <ScrollView contentContainerStyle={styles.infoContainer}>
                        <View style={styles.separator} />
                        {Object.keys(membersData).map((memberId) => {

                            const data = membersData[memberId]

                            return (
                                <>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingVertical: 10 }} key={memberId}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', width: '100%'}}>
                                            <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <Text style={styles.subtitleText}>{data.firstName.charAt(0).toUpperCase() + data.lastName.charAt(0).toUpperCase()}</Text>
                                            </View>
                                            <View>
                                                <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.firstName}</Text>
                                                <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.lastName}</Text>
                                            </View>

                                        </View>
                                        <></>
                                    </View>
                                    <View style={styles.separator} key={`seperator${memberId}`} />
                                </>

                            )
                        })}

                        <View style={{ display: 'flex', width: '100%', marginTop: 20 }}>
                            <Text style={{ fontSize: 20, fontFamily: "Montserrat_700Bold" }}>Invited</Text>
                        </View>
                        <View style={styles.separator} />

                        {Object.keys(invitedData).map((invitedId) => {

                            const data = invitedData[invitedId]

                            return (
                                <>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingVertical: 10 }} key={invitedId}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', width: '100%', }} >
                                            <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <Text style={styles.subtitleText}>{data.firstName.charAt(0).toUpperCase() + data.lastName.charAt(0).toUpperCase()}</Text>
                                            </View>
                                            <View>
                                                <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.firstName}</Text>
                                                <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.lastName}</Text>

                                            </View>

                                        </View>
                                        <></>
                                    </View>
                                    <View style={styles.separator} key={`seperator${invitedId}`} />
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
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        margin: 10,
        flex: 1
    },
    titleText: {
        color: 'black',
        fontSize: 28,
        fontFamily: 'Montserrat_700Bold'
    },
    subtitleText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Montserrat_400Regular'
    },
    infoContainer: {
        flexDirection: 'column',
        paddingHorizontal: 20,
        alignItems: 'center',
        flexGrow: 1
    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    }

})