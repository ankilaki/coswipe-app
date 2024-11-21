import React from 'react'
import { ScrollView, StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import { useDataStore, useUserStore } from '@/store/store';
import { router } from 'expo-router';
import { cancelInvite, getGroupData, joinGroup } from '@/util/apiFunctions';
import CustomCard from '@/components/CustomCard';
import { Feather } from '@expo/vector-icons';

export default function GroupsScreen() {

    const groupData = useDataStore((state: any) => state.groupData)
    const userData = useUserStore((state: any) => state.userData)
    const userId = useUserStore((state: any) => state.userId)
    const token = useUserStore((state: any) => state.token)
    const [invitedData, setInvitedData] = React.useState<any>({})

    React.useEffect(() => {
        async function doEffect() {
            const tempInvitedData: any = {}
            await Promise.all(userData.invited.map((groupId: string) => {
                return getGroupData(groupId, token).then((data) => {
                    tempInvitedData[groupId] = data
                })
            }))
            setInvitedData(tempInvitedData)
        }

        doEffect()
    }, [groupData, userData.invited])

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.groupContainer}>
                {Object.keys(groupData).filter((groupId) => groupData[groupId].active).length < 1 && (
                    <View style={styles.sectionContainer}>
                        <Text style={styles.descriptionText}>Create a Group to start splitting transactions</Text>
                        <TouchableOpacity onPress={() => router.navigate('/groups/create')} style={styles.button}>
                            <Text style={styles.buttonText}>Add Group</Text>
                        </TouchableOpacity>


                    </View>

                )}
                {Object.keys(invitedData).map((groupId) => {

                    const data = invitedData[groupId]

                    return (

                        <CustomCard key={"invited" + groupId}>
                            <Text style={{ fontSize: 20, fontFamily: 'Montserrat_600SemiBold', marginBottom: 10 }}>{data.name}</Text>
                            <View style={{ flexDirection: 'row', width: '100%', marginVertical: 10 }}>
                                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={{ fontSize: 20, fontFamily: 'Montserrat_600SemiBold', color: '#7045F8' }}>{data.members.length}</Text>
                                    <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>Members</Text>
                                </View>
                                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={{ fontSize: 20, fontFamily: 'Montserrat_600SemiBold', color: '#7045F8' }}>{`$${data.limit}`}</Text>
                                    <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>Limit</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row', width: '100%', marginVertical: 10 }}>
                                <TouchableOpacity
                                    onPress={() => cancelInvite(groupId, userId, token)}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        padding: 10,
                                        marginHorizontal: 10,
                                        flex: 1,
                                        borderRadius: 10,
                                        backgroundColor: '#F4F4F6'
                                    }}
                                >
                                    <Text
                                        style={{ fontFamily: 'Montserrat_400Regular' }}
                                    >
                                        Discard
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => joinGroup(groupId, token)}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        padding: 10,
                                        marginHorizontal: 10,
                                        flex: 1,
                                        borderRadius: 10,
                                        backgroundColor: '#E0D7FD'
                                    }}
                                >
                                    <Text
                                        style={{ fontFamily: 'Montserrat_400Regular' }}
                                    >
                                        Join
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </CustomCard>
                    )
                })}
                {Object.keys(groupData).filter((groupId) => groupData[groupId].active).map((groupId) => {

                    return (
                        <GroupCard
                            key={groupId}
                            id={groupId}
                            onPress={() => router.push(`/groups/${groupId}/`)}
                        />
                    )
                })}
                <CustomCard borderless>
                    <TouchableOpacity
                        style={{width: '100%', flexDirection: 'row', justifyContent: 'space-between', padding: 10}}
                        onPress={() => router.navigate('/groups/archived')}
                    >
                        <Text style={{ fontSize: 18, fontFamily: "Montserrat_400Regular"}}>
                            Archived
                        </Text>
                        <Feather name='chevron-right' size={24} color={'black'}/>

                    </TouchableOpacity>
                </CustomCard>

            </ScrollView>
        </View>
    );
}

function GroupCard(props: any) {

    const item = useDataStore((state: any) => state.groupData[props.id])

    if (!item) {
        return null
    }

    return (
        <CustomCard borderless>
            <TouchableOpacity
                style={{
                    display: 'flex',
                    height: 60,
                    width: '100%',
                    flexDirection: 'row',
                    borderRadius: 10,
                    backgroundColor: '#FBFBFB',

                    alignItems: 'center',
                    overflow: 'hidden'
                }}
                onPress={() => props.onPress()}
            >
                <View style={{ display: 'flex', height: '100%', padding: 10, backgroundColor: '#FBFBFB', flexDirection: 'row', flexGrow: 1 }}>
                    <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FBFBFB', flex: 1 }}>
                        <Text style={{ fontSize: 18, fontFamily: 'Montserrat_400Regular', flexWrap: 'wrap', flexGrow: 1 }}>{item.name}</Text>
                        <View style={{ height: 12, width: '100%', borderRadius: 10, backgroundColor: '#F4F4F6', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                            <View style={{ backgroundColor: '#E0D7FD', borderRadius: 10, width: `${Math.max(item.totalCharge / item.limit * 100, 5)}%`, height: 10 }} />
                        </View>
                    </View>
                </View>

            </TouchableOpacity>
        </CustomCard>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#F4F4F6',

    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    separator: {
        height: 1,
        width: '100%',
        backgroundColor: 'black'
    },

    groupContainer: {
        flexDirection: 'column',
        backgroundColor: '#F4F4F6',
        paddingHorizontal: 25,
        paddingTop: 20
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sectionContainer: {
        width: '100%',
        alignItems: 'center'
    },

    buttonText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
        color: 'black'
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        margin: 10,
        borderRadius: 10,
        backgroundColor: '#E0D7FD'
    },
    descriptionText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
        color: 'black',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        marginVertical: 20
    }
});
