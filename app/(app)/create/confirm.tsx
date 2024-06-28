import ActionButton from '@/components/ActionButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import GroupCard from '@/components/GroupCard';
import GroupSelectModal from '@/components/GroupSelectModal';
import LoadingModal from '@/components/LoadingModal';
import UserIcon from '@/components/UserIcon';
import { useCreateStore, useDataStore, useUserStore } from '@/store/store';
import { createCashSplit, createSplit, getUserData } from '@/util/apiFunctions';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, TouchableOpacity, View, StyleSheet, Text, TextInput, Image, Animated, Easing } from 'react-native';
import analytics, { FirebaseAnalyticsTypes } from '@react-native-firebase/analytics'
import { getUser } from '@/store/cache';


export default function ConfirmScreen() {
    const [createState] = useCreateStore((state: any) => [state])
    const transactionData = useDataStore((state: any) => {
        return state.transactionData[createState.transactionId]
    })
    const [amount, setAmount] = React.useState(() => {
        const splitTotal = createState.type == 'card' ? transactionData.amount : createState.amount
        return ((splitTotal / (createState.config.length + 1)) * createState.config.length).toFixed(2)
    })
    const [subAmount, setSubAmount] = React.useState(() => {
        const splitTotal = createState.type == 'card' ? transactionData.amount : createState.amount
        return ((splitTotal / (createState.config.length + 1))).toFixed(2)
    })
    const [membersData, setMembersData] = React.useState<Array<any>>([])
    const [loading, setLoading] = React.useState(false)
    const [userId, token] = useUserStore((state: any) => [state.userId, state.token])
    const [success, setSuccess] = React.useState(false)

    async function handlePress() {
        setLoading(true)
        if (createState.type == 'card') {
            await createSplit(
                createState.groupId, 
                createState.transactionId, 
                createState.cardId, 
                createState.config,
                token
            ).then(async () => setSuccess(true))
            .catch((error) => {
                alert(error.response.data)
                console.error(error)
            })
        } else {
            await createCashSplit(
                createState.groupId, 
                parseFloat(createState.amount), 
                createState.title, 
                createState.config,
                token
            ).then(() => setSuccess(true))
            .catch((error) => alert(error.response.data))
        }
        await analytics().logEvent('create_split', {
            amount: parseFloat(createState.type == 'card' ? transactionData.amount : createState.amount),
            value: (createState.type == 'card' ? transactionData.amount : createState.amount).toFixed(2),
            users: createState.config.length + 1,
            type: createState.type, 
        })
        await analytics().logPurchase({
            value: (createState.type == 'card' ? transactionData.amount : createState.amount).toFixed(2),
            currency: 'usd'
        })
        setSuccess(true)
        setLoading(false)
        
    }

    React.useEffect(() => {
        if (success) {
            setTimeout(() => {
                router.navigate("/")
            }, 2000);
        }

    }, [success])

    React.useEffect(() => {
        async function doEffect() {
            const onLoading = () => setLoading(true)
            const data = await Promise.all(
                createState.config.map(async (member: any) => {
                    const userData = await getUser(member.userId, token, onLoading);
                    return {
                        ...userData,
                        userId: member.userId
                    };
                })
            );
            setMembersData(data);
            setLoading(false)

        }
        doEffect()
        console.log(createState)
    }, [])

    if (loading) {
        return (
            <LoadingModal loading={loading}></LoadingModal>
        )
    }

    if (success) {
        return (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 40, color: '#7045F8' }}>Success!</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={{ ...styles.itemContainer, justifyContent: 'center' }}>
                    <Text style={{ fontFamily: 'Montserrat_600SemiBold', fontSize: 40, color: '#7045F8' }}>{`$${amount}`}</Text>

                </View>
                <View style={{ ...styles.itemContainer, flexDirection: 'column' }}>
                    <CustomCard>
                        {createState.type == 'card' ? (
                            <View
                                style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden' }}
                            >
                                <Image
                                    style={{ height: 40, width: 40, marginHorizontal: 10, borderRadius: 10 }}
                                    source={{
                                        uri: transactionData.logo_url ? transactionData.logo_url : transactionData.personal_finance_category_icon_url
                                    }}
                                />
                                <View style={{ display: 'flex', height: '100%', paddingVertical: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                                    <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexWrap: 'wrap' }}>
                                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', flexGrow: 1 }}>{transactionData.name.substring(0, 15)}</Text>
                                        <Text style={{ fontSize: 14, fontFamily: 'Montserrat_400Regular' }}>{transactionData.date}</Text>
                                    </View>
                                    <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', flexGrow: 1, alignItems: 'flex-end', marginRight: 10 }}>
                                        <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium' }}>{'$' + transactionData.amount}</Text>

                                    </View>
                                </View>

                            </View>

                        ) : (
                            <View
                                style={{ display: 'flex', width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden', justifyContent: 'space-between' }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Feather name='dollar-sign' size={24} color={'black'} />
                                    <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium', flexWrap: 'wrap', marginLeft: 10 }}>{createState.title}</Text>
                                </View>
                                <View>
                                    <Text style={{ fontSize: 16, fontFamily: 'Montserrat_500Medium' }}>{`$${createState.amount}`}</Text>
                                </View>
                            </View>
                        )}

                    </CustomCard>

                </View>
                <View style={{ ...styles.itemContainer, flexDirection: 'column' }}>
                    {membersData.map((item: any) => {

                        const memberId = item.userId;

                        return (
                            <View style={{ width: '100%', alignItems: 'center', padding: 15, flexDirection: 'row', marginVertical: 10 }} key={memberId}>
                                <UserIcon userId={memberId} size={30} />
                                <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>{`${item.firstName} ${item.lastName.charAt(0)}.`}</Text>
                                <View style={{ flex: 1, flexDirection: 'row-reverse' }}>
                                    <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 16, marginLeft: 10 }}>{`- $${subAmount}`}</Text>
                                </View>
                            </View>
                        )

                    })}
                </View>


            </ScrollView>
            <View style={styles.footerContainer}>
                <ActionButton label={'Split'} onPress={handlePress}/>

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