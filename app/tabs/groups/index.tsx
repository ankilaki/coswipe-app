import React from 'react'
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { Text, View } from '@/components/Themed';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDataStore } from '@/store/store';
import { router } from 'expo-router';

export default function GroupsScreen() {

    const groupData = useDataStore((state: any) => state.groupData)

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.groupContainer}>
                {Object.keys(groupData).map((groupId) => {

                    return (
                        <GroupCard
                            key={groupId}
                            id={groupId}
                            onPress={() => router.push(`/tabs/groups/${groupId}/`)}
                        />
                    )
                })}
            </ScrollView>
        </View>
    );
}

function GroupCard(props: any) {

    const item = useDataStore((state: any) => state.groupData[props.id])

    return (
        <TouchableOpacity
            style={{ display: 'flex', height: 85, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#F4F4F4', marginVertical: 10, alignItems: 'center', overflow: 'hidden' }}
            onPress={() => props.onPress()}
        >
            <View style={{ display: 'flex', height: '100%', padding: 10, backgroundColor: '#F4F4F4', flexDirection: 'row', flexGrow: 1 }}>
                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#F4F4F4', flex: 1 }}>
                    <Text style={{ fontSize: 20, fontFamily: 'Montserrat_700Bold', flexWrap: 'wrap', flexGrow: 1 }}>{item.name}</Text>
                    <View style={{ height: 15, width: '100%', borderRadius: 10, backgroundColor: '#E3E3E3', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                        <View style={{ backgroundColor: '#63BB30', borderRadius: 10, width: `${Math.max(item.totalCharge / item.limit * 100, 5)}%`, height: 13 }} />
                    </View>
                </View>
                <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: '#F4F4F4', paddingHorizontal: 10 }}>
                    <AntDesign name="right" size={20} color="black" />
                </View>
            </View>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        paddingHorizontal: 25, 
        paddingTop: 20
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
    groupContainer: {
        flex: 1,
        flexDirection: 'column'
    }, 
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center', 
    },
});
