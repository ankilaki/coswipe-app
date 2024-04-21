import { signOut } from 'firebase/auth';
import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { Feather } from '@expo/vector-icons';
import { usePersistStore, useUserStore } from '@/store/store';
import UserIcon from '@/components/UserIcon';
const { auth } = require('@/firebaseConfig.native');


export default function AccountsScreen() {

    const userData = useUserStore((state: any) => state.userData)
    const userId = useUserStore((state: any) => state.userId)
    const setOnboarded = usePersistStore((state: any) => state.setOnboarded)

    function handlePress() {
        signOut(auth).catch((error) => {
            console.error(error)
        })

    }
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <TouchableOpacity style={{...styles.itemContainer, marginBottom: 30}} onPress={() => router.navigate('/account/profile')}>
                    <UserIcon size={40} firstName={userData.firstName} lastName={userData.lastName} userId={userId}/>
                    <View style={styles.itemDescriptionContainer}>
                        <Text style={styles.itemText}>{`${userData.firstName} ${userData.lastName}`}</Text>
                        <Text style={{...styles.itemText, fontSize: 14}}>{userData.email}</Text>
                    </View>
                    <View style={styles.itemIconContainer}>
                        <Feather name='chevron-right' size={20} color={'black'} />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.itemContainer} onPress={() => router.navigate('/account/changepassword')}>
                    <Text style={styles.itemText}>Change Password</Text>
                    <View style={styles.itemIconContainer}>
                        <Feather name='chevron-right' size={20} color={'black'} />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.itemContainer} onPress={() => {
                    setOnboarded(false)
                    router.navigate("/")
                }}>
                    <Text style={styles.itemText}>How to Use CoSwipe</Text>
                    <View style={styles.itemIconContainer}>
                        <Feather name='chevron-right' size={20} color={'black'} />
                    </View>
                </TouchableOpacity>


            </ScrollView>
            <View style={styles.footerContainer}>
                <TouchableOpacity style={styles.itemContainer} onPress={() => handlePress()}>
                    <Text style={{ ...styles.itemText, color: '#7045F8', fontFamily: 'Montserrat_500Medium' }}>Log Out</Text>
                    <View style={styles.itemIconContainer}>
                        <Feather name='log-out' size={24} color={'#7045F8'} />
                    </View>
                </TouchableOpacity>

            </View>



        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingBottom: 40
    },
    scrollContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        flex: 1,
        flexGrow: 1,
        width: '100%',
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
        justifyContent: 'flex-start',
        paddingVertical: 10,
        borderRadius: 10
    },
    itemText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
        color: 'black',
    },
    itemIconContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center'
    },  
    itemDescriptionContainer: {
        marginLeft: 10, 
        justifyContent: 'space-between'
    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    },

})