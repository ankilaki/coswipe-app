import { useUserStore } from '@/store/store';
import React from 'react'; 
import {View, Text, StyleSheet, ScrollView} from 'react-native'; 

export default function ProfileScreen() {


    const data = useUserStore((state: any) => state.userData)

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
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
    }
})