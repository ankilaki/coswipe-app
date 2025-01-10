import ActionButton from '@/components/ActionButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import GroupCard from '@/components/GroupCard';
import GroupSelectModal from '@/components/GroupSelectModal';
import LoadingModal from '@/components/LoadingModal';
import UserIcon from '@/components/UserIcon';
import { useCreateGroupStore, useCreateStore, useUserStore } from '@/store/store';
import { createCashSplit } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, TouchableOpacity, View, StyleSheet, Text, TextInput, Platform, } from 'react-native';


export default function Cash() {


    const [setTitleStore, setAmountStore] = useCreateStore((state: any) => [state.setTitle, state.setAmount])
    const [amount, setAmount] = React.useState<string | null>(null)
    const [title, setTitle] = React.useState<string | null>(null)

    async function handlePress() {
        if (amount && title && parseFloat(amount) > 0 && title.length > 2) {
            setTitleStore(title)
            setAmountStore(amount)
            router.navigate('/create/group')
        }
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
                    placeholder="What's it for?"
                    textContentType={'none'}
                    autoCapitalize='words'
                    onChangeText={(s: string) => setTitle(s)}
                    value={title ? title : undefined}
                    maxLength={50}
                />

            </ScrollView>
            <View style={styles.footerContainer}>
                <TouchableOpacity style={{flexDirection: 'row'}} onPress={handlePress}>
                    <Text style={{ fontSize: 18, fontFamily: 'Montserrat_500Medium', color: '#7045F8' }}>Next</Text>
                    <Feather name='chevron-right' size={24} color={'#7045F8'} />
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
        padding: Platform.OS == 'android' ? 0 : 10,
        margin: 0,
        fontSize: 36,
        height: 50,
        fontFamily: 'Montserrat_400Regular', 
        minWidth: 30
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