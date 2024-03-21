import UserIcon from '@/components/UserIcon';
import { useUserStore } from '@/store/store';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { getStorage, ref, uploadBytes } from 'firebase/storage';
import { uploadImageAsync } from '@/util';

export default function ProfileScreen() {


    const data = useUserStore((state: any) => state.userData)
    const userId = useUserStore((state: any) => state.userId)

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        try {
            let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.All,
                allowsEditing: true,
                aspect: [3, 3],
                quality: 0.2,
            });

            console.log(result);

            if (!result.canceled) {
                const uri = result.assets[0].uri
                const downloadUrl = await uploadImageAsync(uri, "profile_pics/" + userId)
                console.log(downloadUrl)
                alert("Profile Picture Updated Successfully. Refresh App for changes to appear.")
            }

        } catch (error) {
            console.log(error);
            alert("Failed to update Profile Picure")
        }


    };



    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={{ ...styles.sectionContainer, alignItems: 'center' }}>
                    <UserIcon
                        size={150}
                        firstName={data.firstName}
                        lastName={data.lastName}
                        userId={userId}
                    />
                    <TouchableOpacity onPress={() => pickImage()} style={styles.button}>
                        <Text style={{...styles.sectionText, marginTop: 0}}>Change Photo</Text>
                    </TouchableOpacity>

                </View>
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTypeText}>Name</Text>
                    <Text style={styles.sectionText}>{`${data.firstName} ${data.lastName}`}</Text>
                </View>
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTypeText}>Email</Text>
                    <Text style={styles.sectionText}>{data.email}</Text>
                </View>
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTypeText}>Phone</Text>
                    <Text style={styles.sectionText}>{data.phone}</Text>
                </View>
            </ScrollView>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
        alignItems: 'flex-start',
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
    button: {
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: 10, 
        margin: 10, 
        marginTop: 20,
        borderRadius: 10, 
        backgroundColor: '#F4F4F6'
    }
})