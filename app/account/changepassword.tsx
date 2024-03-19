import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import LoadingModal from '@/components/LoadingModal';
import { useUserStore } from '@/store/store';
import { isStrongPassword } from '@/util';
import { EmailAuthProvider, getAuth, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import {router} from 'expo-router';
const { auth } = require('@/firebaseConfig.native');

export default function ChangePasswordScreen() {





    const data = useUserStore((state: any) => state.userData)

    const [password, setPassword] = React.useState('')
    const [newPassword, setNewPassword] = React.useState('')
    const [newPassword2, setNewPassword2] = React.useState('')
    const [loading, setLoading] = React.useState(false)

    async function handlePress() {
        setLoading(true)
        try {
            const auth = getAuth();
            const user = auth.currentUser;

            if (newPassword != newPassword2) {
                throw new Error("Passwords do not match")
            }

            isStrongPassword(newPassword)

            if (user && user.email) {
                const credential = EmailAuthProvider.credential(
                    user.email,
                    password
                )
                await reauthenticateWithCredential(user, credential).catch(() => {
                    throw new Error("Password did not match existing password")
                })

                await updatePassword(user, newPassword).catch(() => {
                    throw new Error("Failed to update password")
                })

            }

            alert("Password Changed Successfully")
            router.navigate('/tabs/')
            

        } catch (error: any) {
            alert(error.message)
        }
        setLoading(false)
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeaderContainer}>
                        <Text style={styles.sectionTypeText}>Old Password</Text>
                    </View>

                    <CustomTextInput
                        placeholder='Old Password'
                        textContentType={'password'}
                        secureTextEntry={true}
                        onChangeText={(s: string) => setPassword(s)}
                    />
                </View>
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeaderContainer}>
                        <Text style={styles.sectionTypeText}>New Password</Text>
                    </View>

                    <CustomTextInput
                        placeholder='New Password'
                        textContentType={'password'}
                        secureTextEntry={true}
                        onChangeText={(s: string) => setNewPassword(s)}
                    />
                </View>
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeaderContainer}>
                        <Text style={styles.sectionTypeText}>Confirm New Password</Text>
                    </View>

                    <CustomTextInput
                        placeholder='Confirm New Password'
                        textContentType={'password'}
                        secureTextEntry={true}
                        onChangeText={(s: string) => setNewPassword2(s)}
                    />
                </View>

            </ScrollView>
            <View style={styles.footerContainer}>
                <CustomCard borderless>
                    <TouchableOpacity style={styles.buttonStyle} onPress={() => handlePress()}>
                        <Text style={styles.buttonText}>Change Password</Text>
                    </TouchableOpacity>

                </CustomCard>
            </View>
            <LoadingModal loading={loading}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        flexGrow: 1,
        backgroundColor: '#FFFFFF',
    },
    sectionContainer: {
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 20,
    },
    sectionTypeText: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 12,
        marginBottom: 5,
        color: 'black'
    },
    sectionText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
        marginTop: 5,
        color: 'black'
    },
    sectionHeaderContainer: {
        width: 300,
        flexDirection: 'row'
    }, 
    footerContainer: {
        flexDirection: 'column',
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF', 
        marginBottom: 20
    },
    buttonStyle: {
        padding: 15, 
        width: '100%', 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: '#7045F8', 
        borderRadius: 10, 
    }, 
    buttonText: {
        fontFamily: 'Montserrat_500Medium', 
        color: '#FFFFFF', 
        fontSize: 16
    }
})