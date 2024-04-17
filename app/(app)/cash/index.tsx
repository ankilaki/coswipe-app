import ActionButton from '@/components/ActionButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import GroupCard from '@/components/GroupCard';
import GroupSelectModal from '@/components/GroupSelectModal';
import LoadingModal from '@/components/LoadingModal';
import UserIcon from '@/components/UserIcon';
import { useUserStore } from '@/store/store';
import { createCashSplit } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, TouchableOpacity, View, StyleSheet, Text, TextInput, } from 'react-native';


export default function CashSplit() {

    const token = useUserStore((state: any) => state.token)

    const [amount, setAmount] = React.useState<string | null>(null)
    const [title, setTitle] = React.useState<string | null>(null)
    const [group, setGroup] = React.useState<string | null>(null)
    const [groupModalVisible, setGroupModalVisible] = React.useState(false)
    const [loading, setLoading] = React.useState(false)

    async function handlePress() {
        setLoading(true)
        try {
            if (amount && title && group) {
                await createCashSplit(group, parseFloat(amount), title, token)
            }
            router.navigate("/")
        } catch (error: any) {
            alert(error.message)
        }
        setLoading(false)
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={{ ...styles.itemContainer, justifyContent: 'center', marginTop: 20 }}>
                    <Text style={{ fontSize: 36, fontFamily: 'Montserrat_400Regular' }}>{"$"}</Text>
                    <TextInput
                        keyboardType='numeric'
                        style={styles.amountEntry}
                        placeholder='0'
                        onChangeText={(s: string) => setAmount(s)}
                        value={amount ? amount : undefined}
                        onBlur={() => {
                            if (amount)
                                setAmount(parseFloat(amount).toFixed(2))
                        }}
                    />
                </View>
                <CustomTextInput
                    placeholder='What is it for?'
                    textContentType={'none'}
                    autoCapitalize='words'
                    onChangeText={(s: string) => setTitle(s)}
                />
                <View style={{width: 300, marginTop: 20}}>
                    <CustomCard borderless>
                        {group ? (
                            <GroupCard
                                id={group}
                                onPress={() => setGroupModalVisible(true)}
                            />
                        ) : (
                            <TouchableOpacity
                                style={styles.groupButton}
                                onPress={() => setGroupModalVisible(true)}
                            >
                                <Text style={styles.groupButtonText}> Select a Group </Text>
                            </TouchableOpacity>
                        )}
                    </CustomCard>
                </View>

            </ScrollView>
            <GroupSelectModal visible={groupModalVisible} setVisible={setGroupModalVisible} setGroup={setGroup} />
            <LoadingModal loading={loading}/>
            <View style={styles.footerContainer}>
                <ActionButton 
                label='Split' 
                onPress={() => handlePress()} 
                disabled={!amount || !group || !title || parseFloat(amount) < 1 || title.length < 2}
                />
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