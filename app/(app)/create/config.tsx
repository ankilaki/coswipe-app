import ActionButton from '@/components/ActionButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import GroupCard from '@/components/GroupCard';
import GroupSelectModal from '@/components/GroupSelectModal';
import LoadingModal from '@/components/LoadingModal';
import UserIcon from '@/components/UserIcon';
import { getUser } from '@/store/cache';
import { useCreateStore, useDataStore, useUserStore } from '@/store/store';
import { createCashSplit, getUserData } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, TouchableOpacity, View, StyleSheet, Text, TextInput, } from 'react-native';


export default function ConfigScreen() {
    const [groupId, setConfig] = useCreateStore((state: any) => [state.groupId, state.setConfig])
    const [userId, token] = useUserStore((state: any) => [state.userId, state.token])
    const [loading, setLoading] = React.useState(false)
    const members = useDataStore((state: any) => {
        const temp = state.groupData[groupId].members
        return temp.filter((memberId: any) => memberId != userId)
    })
    const [membersData, setMembersData] = React.useState<Array<any>>([])
    const [users, setUsers] = React.useState<Array<string>>(members)


    async function handlePress() {
        if (users.length > 0) {
            setConfig(users.map((userId) => {
                return { userId: userId }
            }))
            router.navigate('/create/confirm')
        }
    }

    React.useEffect(() => {
        async function doEffect() {
            const onLoading = () => setLoading(true)
            const data = await Promise.all(
                members.map(async (memberId: string) => {
                    const userData = await getUser(memberId, token, onLoading);
                    return {
                        ...userData,
                        userId: memberId
                    };
                })
            );
            setMembersData(data);
            setLoading(false)

        }
        doEffect()

    }, [])

    if (loading) {
        return (
            <LoadingModal loading={loading}></LoadingModal>
        )
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.itemContainer}>
                    <Text style={styles.itemHeaderText}>Select Users</Text>
                    <View
                        style={{
                            shadowColor: 'darkgrey',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.8,
                            shadowRadius: 1,
                            backgroundColor: 'transparent',

                        }}
                    >
                        <TouchableOpacity
                            style={{ padding: 5, paddingHorizontal: 10, backgroundColor: users.length > 0 ? '#E0D7FD' : '#FFFFFF', borderRadius: 10, elevation: 1 }}
                            onPress={() => {
                                if (users.length == 0) {
                                    setUsers(members)
                                } else {
                                    setUsers([])
                                } 
                            }}
                        >
                            <Text style={{fontSize: 16, fontFamily: 'Montserrat_400Regular'}}>{`${users.length} Selected`}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={{ ...styles.itemContainer, flexDirection: 'column' }}>
                    {membersData.map((data: any) => {

                        return (
                            <CustomCard borderless key={data.userId}>
                                <View style={{ width: '100%', backgroundColor: '#F4F4F6', borderRadius: 10 }}>
                                    <TouchableOpacity
                                        style={{
                                            justifyContent: 'flex-start',
                                            alignItems: 'center',
                                            padding: 15,
                                            width: '100%',
                                            borderRadius: 10,
                                            backgroundColor: users.includes(data.userId) ? '#E0D7FD' : '#FFFFFF',
                                            flexDirection: 'row',
                                            elevation: 1
                                        }}
                                        onPress={() => {
                                            if (users.includes(data.userId)) {
                                                const newarr = users.filter((id) => id != data.userId)
                                                setUsers(newarr)
                                            } else {
                                                setUsers(users.concat([data.userId]))
                                            }
                                        }}
                                    >
                                        <UserIcon userId={data.userId} size={30} />
                                        <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>{`${data.firstName} ${data.lastName}`}</Text>
                                    </TouchableOpacity>
                                </View>
                            </CustomCard>

                        )
                    })}
                </View>


            </ScrollView>
            <View style={styles.footerContainer}>
                <TouchableOpacity style={{ flexDirection: 'row' }} onPress={handlePress}>
                    <Text style={{ fontSize: 18, fontFamily: 'Montserrat_500Medium', color: '#7045F8' }}>Next</Text>
                    <Feather name='chevron-right' size={24} color={'#7045F8'} />
                </TouchableOpacity>

            </View>



        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        paddingBottom: 40
    },
    scrollContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    footerContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderRadius: 10,
        width: '100%'
    },
    itemHeaderText: {
        fontSize: 18,
        fontFamily: 'Montserrat_500Medium',
        color: 'black'
    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    },


})