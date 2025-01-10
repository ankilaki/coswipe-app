import ActionButton from '@/components/ActionButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import GroupCard from '@/components/GroupCard';
import GroupSelectModal from '@/components/GroupSelectModal';
import LoadingModal from '@/components/LoadingModal';
import UserIcon from '@/components/UserIcon';
import { useCreateStore, useUserStore } from '@/store/store';
import { createCashSplit } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, TouchableOpacity, View, StyleSheet, Text, TextInput, } from 'react-native';


export default function CreateIndex() {
    const [setType, clear] = useCreateStore((state: any) => [state.setType, state.clear])

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.itemContainer}>
                    <Text style={styles.itemHeaderText}>Choose a Type</Text>
                </View>
                <View style={{ ...styles.itemContainer, flexDirection: 'column' }}>
                    <CustomCard borderless>
                        <View style={{ width: '100%', backgroundColor: '#F4F4F6', borderRadius: 10 }}>
                            <TouchableOpacity
                                style={{ justifyContent: 'flex-start', alignItems: 'center', padding: 15, width: '100%', borderRadius: 10, backgroundColor: 'white', flexDirection: 'row', elevation: 1 }}
                                onPress={() => {
                                    clear()
                                    setType('card')
                                    router.navigate('/create/transactions')
                                }}
                            >
                                <Feather name='credit-card' size={30} color={'black'} />
                                <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>Card</Text>
                                <View style={{ flex: 1 }} />
                                <Feather name='chevron-right' size={20} color={'black'} />
                            </TouchableOpacity>
                        </View>
                    </CustomCard>
                    <CustomCard borderless>
                        <View style={{ width: '100%', backgroundColor: '#F4F4F6', borderRadius: 10 }}>
                            <TouchableOpacity
                                style={{ justifyContent: 'flex-start', alignItems: 'center', padding: 15, width: '100%', borderRadius: 10, backgroundColor: 'white', flexDirection: 'row', elevation: 1 }}
                                onPress={() => {
                                    clear()
                                    setType('cash')
                                    router.navigate('/create/cash')
                                }}
                            >
                                <Feather name='dollar-sign' size={30} color={'black'} />
                                <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>Cash</Text>
                                <View style={{ flex: 1 }} />
                                <Feather name='chevron-right' size={20} color={'black'} />
                            </TouchableOpacity>
                        </View>
                    </CustomCard>
                </View>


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
        borderRadius: 10,
        width: '100%'
    },
    itemHeaderText: {
        fontSize: 18,
        fontFamily: 'Montserrat_500Medium',
        color: 'black'
    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    },


})