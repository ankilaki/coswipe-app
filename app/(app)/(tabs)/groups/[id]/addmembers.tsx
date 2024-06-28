import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, TextInput, ScrollView, Modal, ActivityIndicator } from 'react-native'
import CustomTextInput from '@/components/CustomTextInput';
import { router, useLocalSearchParams } from 'expo-router'
import { searchUser, sendInvite } from '@/util/apiFunctions';
import { useDataStore, useUserStore } from '@/store/store';
import UserIcon from '@/components/UserIcon';
import LoadingModal from '@/components/LoadingModal';
import { Feather } from '@expo/vector-icons';

export default function AddMembersScreen() {

    const { id } = useLocalSearchParams<any>()
    const groupData = useDataStore((state: any) => state.groupData[id])
    const token = useUserStore((state: any) => state.token)

    const [loading, setLoading] = React.useState(false)
    const [searchTerm, setSearchTerm] = React.useState('')
    const [searchData, setSearchData] = React.useState<any>({})
    const [selectedUsers, setSelectedUsers] = React.useState<Array<any>>([])

    async function handlePress() {
        setLoading(true)
        await sendInvite(selectedUsers.map((item) => item.userId), id, token);
        setLoading(false)
        router.back()
    }

    React.useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            setSearchData(await searchUser(searchTerm, token))
        }, 1000)

        return () => clearTimeout(delayDebounceFn)
    }, [searchTerm])



    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View style={styles.container}>

                <View style={{ borderRadius: 10, margin: 10, backgroundColor: '#FFFFFF', flex: 1 }}>
                    <TextInput
                        style={styles.input}
                        onChangeText={(s: any) => setSearchTerm(s)}
                        placeholder='Search a Name, Email, or Phone Number'
                    />

                </View>
                {selectedUsers.length > 0 && (
                    <TouchableOpacity
                        style={{ padding: 10, borderRadius: 10, backgroundColor: '#7045F8', justifyContent: 'center', alignItems: 'center' }}
                        onPress={() => handlePress()}
                    >
                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', color: 'white' }}>{"Add"}</Text>
                    </TouchableOpacity>

                )}

            </View>
            <ScrollView contentContainerStyle={styles.infoContainer}>
                <View style={{ width: '100%', flexWrap: 'wrap', marginVertical: 2, flexDirection: 'row' }}>
                    {selectedUsers.map((user) => (
                        <View
                            style={{
                                shadowColor: 'darkgrey',
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: 0.8,
                                shadowRadius: 1,
                                backgroundColor: 'transparent',
                                marginVertical: 5,
                                marginHorizontal: 5,
                            }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center', borderRadius: 10, backgroundColor: '#FFFFFF', padding: 5, margin: 5 }} key={user.userId}>
                                <UserIcon size={20} userId={user.userId} />
                                <Text style={{ ...styles.nameText, marginHorizontal: 5 }}>{user.firstName + " " + user.lastName.substring(0, 1) + "."}</Text>
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedUsers(selectedUsers.filter((item) => item.userId != user.userId))
                                    }}
                                    style={{ height: 20, width: 20, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: "#ffffff" }}
                                >
                                    <Feather name='x' size={20} color={"black"} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>
                <View style={styles.separator} ></View>

                {Object.keys(searchData).map((userId: any) => {

                    const data = searchData[userId]

                    return (
                        <>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    width: '100%',
                                    justifyContent: 'space-between',
                                    overflow: 'hidden',
                                    marginVertical: 10,
                                    borderRadius: 10
                                }}
                                key={userId}
                            >
                                <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginRight: 10 }}>
                                    <UserIcon size={40} userId={userId} />

                                </View>
                                <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flex: 1 }}>
                                    <Text style={styles.nameText}>{data.firstName + " " + data.lastName}</Text>
                                    <Text style={styles.nameText}>{data.email}</Text>
                                    {/* <Text style={styles.nameText}>{data.phone}</Text> */}
                                </View>

                                <View style={{ flexDirection: 'row', justifyContent: "flex-end", alignItems: 'center', marginLeft: 10 }}>
                                    {groupData.members.includes(userId) ? (
                                        <Text style={styles.joinedText}>Joined!</Text>
                                    ) : groupData.invited.includes(userId) ? (
                                        <Text style={styles.joinedText}>Invited!</Text>
                                    ) : (
                                        <TouchableOpacity
                                            onPress={() => {
                                                setSelectedUsers(selectedUsers.concat([{ userId, ...data }]))
                                            }}
                                            style={{ height: 35, width: 35, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: "#E3E3E3" }}
                                            disabled={selectedUsers.filter((item) => item.userId == userId).length > 0}
                                        >
                                            <Text style={{ fontSize: 18, fontWeight: "600" }}>+</Text>
                                        </TouchableOpacity>
                                    )}

                                </View>

                            </View>
                        </>
                    )
                })}


            </ScrollView>
            <LoadingModal loading={loading} />
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1
    },
    container: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        height: '30%',
        width: '80%'
    },
    input: {
        padding: 10,
        margin: 0,
        width: '100%',
        fontSize: 18,
        height: 50,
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
    },
    subtitleText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Montserrat_700Bold'
    },
    nameText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Montserrat_400Regular'
    },
    joinedText: {
        color: '#7045F8',
        fontSize: 16,
        fontFamily: 'Montserrat_400Regular'
    }
})