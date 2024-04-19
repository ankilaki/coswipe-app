import { useDataStore } from '@/store/store'
import React, { PropsWithChildren, ReactNode, } from 'react'
import { FlatList, Modal, SafeAreaView, TouchableOpacity, View, Text, StyleSheet } from 'react-native'
import GroupCard from './GroupCard'
import { Feather } from '@expo/vector-icons'

type GroupSelectModalProps = {
    visible: boolean
    setVisible: Function
    setGroup: Function
}
export default function GroupSelectModal({ visible, setVisible, setGroup }: GroupSelectModalProps) {

    const groupData = useDataStore((state: any) => state.groupData)
    const [formattedGroupData, setFormattedGroupData] = React.useState<Array<Object>>([])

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
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
        >
            <View style={{ ...styles.container, ...styles.modalStyle }}>
                <SafeAreaView style={{ display: 'flex', flexDirection: 'row', padding: 20, width: '100%', justifyContent: 'space-between' }}>
                    <Feather name='x' color='#FFFFFF' size={20} />
                    <Text style={styles.headerText}>Select a Group</Text>
                    <TouchableOpacity onPress={() => setVisible(false)}>
                        <Feather name='x' color='black' size={20} />
                    </TouchableOpacity>
                </SafeAreaView>
                {formattedGroupData.filter((group: any) => group.active).length < 1 && (
                    <Text style={{fontFamily: 'Montserrat_400Regular'}}>You will need to create a group first before splitting transactions</Text>
                )}
                <FlatList
                    data={formattedGroupData.filter((group: any) => group.active)}
                    style={{ flex: 1, width: '100%' }}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }: any) => {

                        return (
                            <GroupCard
                                id={item.groupId}
                                onPress={() => {
                                    setGroup(item.groupId)
                                    setVisible(false)
                                }}
                            />
                        )
                    }}
                />

            </View>

        </Modal>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: 20
    },
    modalStyle: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
    },
    headerText: {
        marginTop: 20,
        marginBottom: 10,
        fontSize: 18,
        color: 'black',
        fontFamily: "Montserrat_500Medium"
    },
})