import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, TextInput, ScrollView, Modal, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomTextInput from '@/components/CustomTextInput';
import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';
import { router, useLocalSearchParams } from 'expo-router'
import { searchUser, sendInvite } from '@/util/apiFunctions';
import { useDataStore, useUserStore } from '@/store/store';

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
        await sendInvite(selectedUsers.map((item) => item.userId), id, token); //TOPDO
        setLoading(false)
        router.back()
    }

    React.useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            console.log(searchTerm)
            setSearchData(await searchUser(searchTerm, token))
            console.log(searchData)
        }, 1000)

        return () => clearTimeout(delayDebounceFn)
    }, [searchTerm])



    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <SafeAreaView style={styles.container}>

                <View style={{ borderRadius: 10, margin: 10, backgroundColor: '#FBFBFB', flex: 1 }}>
                    <TextInput
                        style={styles.input}
                        onChangeText={(s: any) => setSearchTerm(s)}
                        placeholder='Search a Name, Email, or Phone Number'
                    />

                </View>
                <TouchableOpacity
                    style={{padding: 10, borderRadius: 10, backgroundColor: '#7045F8', justifyContent: 'center', alignItems: 'center'}}
                    onPress={() => handlePress()}
                >
                    <Text style={{fontSize: 16, fontFamily:'Montserrat_700Bold', color: 'white'}}>DONE</Text>
                </TouchableOpacity>

            </SafeAreaView>
            <ScrollView contentContainerStyle={styles.infoContainer}>
                <View style={{ width: '100%', flexWrap: 'wrap', alignItems: 'center', marginVertical: 2 }}>
                    {selectedUsers.map((user) => (
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderRadius: 10, backgroundColor: '#E0D7FD', padding: 5, margin: 5 }} key={user.userId}>
                            <Text style={{ ...styles.nameText, marginRight: 5 }}>{user.firstName + " " + user.lastName}</Text>
                            <TouchableOpacity
                                onPress={() => {
                                    setSelectedUsers(selectedUsers.filter((item) => item.userId != user.userId))
                                }}
                                style={{ height: 20, width: 20, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: "#E0D7FD" }}
                            >
                                <Text style={{ fontSize: 18, fontFamily: 'Montserrat_400Regular' }}>X</Text>
                            </TouchableOpacity>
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
                                    marginVertical: 2,
                                    borderRadius: 10
                                }}
                                key={userId}
                            >
                                <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginRight: 10 }}>
                                    <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={styles.subtitleText}>{data.firstName.charAt(0).toUpperCase() + data.lastName.charAt(0).toUpperCase()}</Text>
                                    </View>

                                </View>
                                <View style={{justifyContent: 'flex-start', alignItems: 'flex-start', flex: 1}}>
                                    <Text style={styles.nameText}>{data.firstName + " " + data.lastName}</Text>
                                    <Text style={styles.nameText}>{data.email}</Text>
                                    <Text style={styles.nameText}>{data.phone}</Text>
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
                            <View style={styles.separator} key={`key${userId}`} />
                        </>
                    )
                })}


            </ScrollView>
            <Modal
                animationType='fade'
                transparent={true}
                visible={loading}

            >
                <View
                    style={{ ...styles.container, justifyContent: 'center', backgroundColor: 'rgba(244, 244, 244, 0.5)', paddingHorizontal: 20 }}
                >
                    <ActivityIndicator size="large" color="#7045F8"/>
                </View>

            </Modal>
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