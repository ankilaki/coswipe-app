import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useDataStore, useUserStore } from '@/store/store';
import { addAdmin, cancelInvite, getUserData } from '@/util/apiFunctions';
import UserIcon from '@/components/UserIcon';
import { Feather } from '@expo/vector-icons';
import LoadingModal from '@/components/LoadingModal';
import ConfirmDialog from '@/components/modals/ConfirmDialog';

export default function GroupsMembersScreen() {
    const { id } = useLocalSearchParams<any>()

    const [loading, setLoading] = React.useState(true)
    const groupData = useDataStore((state: any) => state.groupData[id])
    const token = useUserStore((state: any) => state.token)
    const userId = useUserStore((state: any) => state.userId)
    const [membersData, setMembersData] = React.useState<any>({})
    const [invitedData, setInvitedData] = React.useState<any>({})
    const [adminCandidate, setAdminCandidate] = React.useState<string | null>(null)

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

    }, [groupData.members, groupData.invited])

    return (
        <View style={styles.container}>


            <ScrollView contentContainerStyle={styles.infoContainer}>
                {Object.keys(membersData).map((memberId) => {

                    const data = membersData[memberId]

                    return (

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingVertical: 10 }} key={memberId}>
                            <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                                <UserIcon size={40} firstName={data.firstName} lastName={data.lastName} userId={memberId} />
                                <View>
                                    <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.firstName + " " + data.lastName}</Text>
                                </View>

                            </View>
                            {groupData.owner.includes(memberId) ? (
                                <View>
                                    <Text style={{ ...styles.subtitleText, marginLeft: 10, color: '#7045F8' }}>{"Admin"}</Text>
                                </View>
                            ) : (
                                <>
                                    {groupData.owner.includes(userId) ? (
                                        <TouchableOpacity onPress={() => setAdminCandidate(memberId)}>
                                            <Feather name='arrow-up-circle' size={24} color={'#7045F8'} />
                                        </TouchableOpacity>
                                    ) : (
                                        <></>

                                    )

                                    }
                                </>
                            )}
                        </View>


                    )
                })}
                {Object.keys(invitedData).length > 1 && (
                    <>
                        <View style={{ display: 'flex', width: '100%', marginTop: 20 }}>
                            <Text style={{ fontSize: 20, fontFamily: "Montserrat_700Bold" }}>Invited</Text>
                        </View>
                        <View style={styles.separator} />
                    </>
                )}


                {Object.keys(invitedData).map((invitedId) => {

                    const data = invitedData[invitedId]

                    return (

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingVertical: 10 }} key={invitedId}>
                            <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', }} >
                                <UserIcon size={40} firstName={data.firstName} lastName={data.lastName} userId={invitedId} />
                                <View>
                                    <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.firstName}</Text>
                                    <Text style={{ ...styles.subtitleText, marginHorizontal: 10 }}>{data.lastName}</Text>

                                </View>

                            </View>
                            <TouchableOpacity onPress={async () => {
                                setLoading(true)
                                await cancelInvite(id, invitedId, token)
                                setLoading(false)
                            }}>
                                <Feather name='x' size={20} color={'black'} />
                            </TouchableOpacity>
                        </View>


                    )
                })}


            </ScrollView>
            <LoadingModal loading={loading} />
            <ConfirmDialog
                title={`Are you sure you want to promote ${adminCandidate && membersData[adminCandidate].firstName} ${adminCandidate && membersData[adminCandidate].lastName} to Admin?`}
                visible={adminCandidate !== null}
                onConfirm={async () => {
                    if (adminCandidate) {
                        addAdmin(id, adminCandidate, token)
                    }
                    setAdminCandidate(null)
                }}
                onCancel={() => setAdminCandidate(null)}
            />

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