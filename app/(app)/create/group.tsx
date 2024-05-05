import GroupCard from '@/components/GroupCard';
import { useCreateStore, useDataStore } from '@/store/store';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, View, StyleSheet, Text, TextInput, FlatList, } from 'react-native';

export default function GroupSelectScreen() {
    const groupData = useDataStore((state: any) => state.groupData)
    const [formattedGroupData, setFormattedGroupData] = React.useState<Array<Object>>([])
    const [setGroup] = useCreateStore((state: any) => [state.setGroupId])

    React.useEffect(() => {
        if (groupData) {
            setFormattedGroupData(Object.keys(groupData).map((groupId: string) => {
                return {
                    ...groupData[groupId],
                    groupId
                }

            }))
        }
    }, [groupData])

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.itemContainer}>
                    <Text style={styles.itemHeaderText}>Select a Group</Text>
                </View>
                {formattedGroupData.filter((group: any) => group.active).length < 1 && (
                    <Text style={{fontFamily: 'Montserrat_400Regular'}}>You will need to create a group first before splitting transactions</Text>
                )}
                {formattedGroupData.filter((group: any) => group.active).map((item: any) => {
                    return (
                        <GroupCard
                            key={item.groupId}
                            id={item.groupId}
                            onPress={() => {
                                setGroup(item.groupId)
                                router.navigate('/create/config')
                            }}
                        />
                    )
                })}



            </ScrollView>
            <View style={styles.footerContainer}>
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
        flex: 1,
        flexGrow: 1,
        width: '100%',
        backgroundColor: '#FFFFFF'
    },
    footerContainer: {
        flexDirection: 'row',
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
    itemHeaderText: {
        fontSize: 18,
        fontFamily: 'Montserrat_500Medium',
        color: 'black'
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
    amountEntry: {
        padding: 10,
        margin: 0,
        fontSize: 36,
        height: 50,
        fontFamily: 'Montserrat_400Regular'
    },
    groupButton: {
        backgroundColor: '#FBFBFB',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        height: 60,
        width: '100%'
    },
    groupButtonText: {
        fontSize: 16,
        color: 'black',
        fontFamily: 'Montserrat_400Regular'
    },


})