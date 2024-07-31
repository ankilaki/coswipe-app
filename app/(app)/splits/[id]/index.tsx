import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator, Platform } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import MapView, { Marker } from 'react-native-maps';
import { router } from 'expo-router';
import { getGroupData, getUserData, undoSplit } from '@/util/apiFunctions';
import { Float } from 'react-native/Libraries/Types/CodegenTypes';
import CustomCard from '@/components/CustomCard';
import UserIcon from '@/components/UserIcon';
import { Feather } from '@expo/vector-icons';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { getUser } from '@/store/cache';
import ActionButton from '@/components/ActionButton';
import ConfirmDialog from '@/components/modals/ConfirmDialog';
import LoadingModal from '@/components/LoadingModal';

export default function SplitIdScreenWrapper() {
    const { id } = useLocalSearchParams<any>()

    const data = useDataStore((state: any) => state.splitData[id])
    console.log(id)
    console.log(data)

    if (data && data.groupId) {
        return <SplitIdScreen/>
    } else {
        return <LoadingModal loading={true}/>
    }


}
function SplitIdScreen() {
    const { id } = useLocalSearchParams<any>()

    const data = useDataStore((state: any) => state.splitData[id])
    const allGroupData = useDataStore((state: any) => state.groupData)
    const cacheGroupData = useDataStore((state: any) => state.groupData[data.groupId])
    const userId = useUserStore((state: any) => state.userId)
    const token = useUserStore((state: any) => state.token)
    const userData = useUserStore((state: any) => state.userData)
    const [chargerData, setChargerData] = React.useState<any>({})
    const [chargeesData, setChargeesData] = React.useState<Array<Object>>([])
    const [loading, setLoading] = React.useState(false)
    const [groupData, setGroupData] = React.useState(cacheGroupData)
    const [undoConfirmVisible, setUndoConfirmVisible] = React.useState(false)
    const [undo, setUndo] = React.useState(() => {
        if (data.undo) {

            return {
                undoable: false,
                message: "This Split has already been undone."
            }
        }

        const now = new Date();
        const past48Hours = new Date(now.getTime() - (48 * 60 * 60 * 1000));
        const givenDate = new Date(data.timestamp);
        const within48hours = givenDate >= past48Hours && givenDate <= now;

        if (userId == data.charger) {
            return {
                undoable: true
            }
        } else if (data.chargees.includes(userId) && within48hours && !groupData.owner.includes(userId)) {
            const timeLeft = ((now.valueOf() - data.timestamp) / 1000 / 60 / 60).toFixed(0)
            return {
                undoable: true,
                message: `${timeLeft} hours left to Undo.`
            }
        } else if (groupData && groupData.active && groupData.owner.includes(userId)) {
            return {
                undoable: true,
                message: "Admins will be able to undo this split as long as the group is active."
            }
        }

        return {
            undoable: false
        }
    })

    React.useEffect(() => {
        async function doEffect() {
            const onLoading = () => setLoading(true)
            if (data.charger == userId) {
                setChargerData(userData)
            } else {
                setChargerData(await getUser(data.charger, token, onLoading))
            }

            if (data.chargees.length > 0) {
                setChargeesData(await Promise.all(data.charges.map(async (charge: any) => {
                    return {
                        ...charge,
                        userData: await getUser(charge.debitUserId, token, onLoading)
                    }
                })))
            }
            console.log(chargeesData)

            if (!(data.groupId in allGroupData)) {
                setLoading(true)
                setGroupData(await getGroupData(data.groupId, token))
            }
            setLoading(false)
        }

        doEffect()

    }, [])

    React.useEffect(() => {
        if (data.undo) {

            setUndo({
                undoable: false,
                message: "This Split has already been undone."
            })
        } else {

            const now = new Date();
            const past48Hours = new Date(now.getTime() - (48 * 60 * 60 * 1000));
            const givenDate = new Date(data.timestamp);
            const within48hours = givenDate >= past48Hours && givenDate <= now;

            if (userId == data.charger) {
                setUndo({
                    undoable: true
                })
            } else if (data.chargees.includes(userId) && within48hours && !groupData.owner.includes(userId)) {
                const timeLeft = ((now.valueOf() - data.timestamp) / 1000 / 60 / 60).toFixed(0)
                setUndo({
                    undoable: true,
                    message: `${timeLeft} hours left to Undo.`
                })
            } else if (groupData && groupData.active && groupData.owner.includes(userId)) {
                setUndo({
                    undoable: true,
                    message: "Admins will be able to undo this split as long as the group is active."
                })
            } else {
                setUndo({
                    undoable: false
                })
            }
        }



    }, [data])

    function GenerateYourShareCard() {
        if (data.charger == userId) {
            return (
                <CustomCard>
                    <Text style={{ fontFamily: 'Montserrat_400Regular' }}>{"You Received"}</Text>
                    <Text style={{ fontSize: 32, fontFamily: 'Montserrat_500Medium', color: '#7045F8' }}>
                        {'+$' + (data.charges.reduce((sum: Float, val: any) => sum + parseFloat(val.amount), 0)).toFixed(2)}
                    </Text>

                </CustomCard>

            )
        } else if (data.charges.map((charge: any) => charge.debitUserId).includes(userId)) {
            const chargeData = data.charges.filter((charge: any) => charge.debitUserId == userId)[0]

            return (
                <CustomCard>
                    <Text style={{ fontFamily: 'Montserrat_400Regular' }}>{"You Paid"}</Text>
                    <Text style={{ fontSize: 32, fontFamily: 'Montserrat_500Medium', marginBottom: 5 }}>
                        {'$' + (chargeData.amount).toFixed(2)}
                    </Text>
                    <Text style={{ fontFamily: "Montserrat_400Regular" }}>{`Through your ${chargeData.transactionMethod == 'balance' ? "CoSwipe Balance" : "Bank Account"}`}</Text>

                </CustomCard>
            )
        }
    }


    return (
        <View style={styles.container}>
            {loading ? (
                <View style={{ ...styles.infoContainer, alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.infoContainer}>
                    <CustomCard>
                        <View style={{ flexDirection: 'row', alignItems: 'center', width: `100%` }}>
                            <UserIcon userId={data.charger} size={24} />
                            <Text style={{ ...styles.infoText, marginLeft: 10 }}>{chargerData && `${chargerData.firstName} ${chargerData.lastName}`}</Text>
                            <View style={{ flex: 1, flexDirection: 'row-reverse', alignItems: 'center' }}>
                                <Text style={styles.infoText}>{`${(new Date(data.timestamp)).toDateString()}`}</Text>

                            </View>


                        </View>
                    </CustomCard>
                    <CustomCard borderless>



                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1, padding: 15, marginTop: 5 }}>
                            <View style={{ justifyContent: 'center' }}>
                                {data.transactionData.logo_url || data.transactionData.personal_finance_category_icon_url ? (
                                    <Image
                                        style={{ height: 50, width: 50, borderRadius: 10 }}
                                        source={{
                                            uri: data.transactionData.logo_url ? data.transactionData.logo_url : data.transactionData.personal_finance_category_icon_url
                                        }}
                                    />
                                ) : (
                                    <View style={{ height: 40, width: 40, justifyContent: 'center', alignItems: 'flex-start' }}>
                                        <Feather name='dollar-sign' size={40} color='black' />
                                    </View>

                                )}

                            </View>

                            <View style={{ flex: 1 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginLeft: 10 }}>
                                    <Text style={styles.subtitleText}>{data.transactionData.category && data.transactionData.category[data.transactionData.category.length - 1].toUpperCase()}</Text>
                                    <Text style={styles.dateText}>{data.transactionData.date}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginLeft: 10 }}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.titleText}>{data.transactionData.name}</Text>

                                    </View>
                                    <View style={{ justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                                        <Text style={styles.amountText}>{'$' + parseFloat(data.amount).toFixed(2)}</Text>

                                    </View>

                                </View>

                            </View>

                            {Platform.OS == 'ios' && data.transactionData.location && data.transactionData.location.lat !== null && (
                                <View style={styles.mapContainer}>
                                    <MapView
                                        style={styles.map}
                                        pitchEnabled={false}
                                        rotateEnabled={false}
                                        scrollEnabled={false}
                                        zoomEnabled={false}
                                        initialRegion={{
                                            latitude: data.transactionData.location.lat,
                                            longitude: data.transactionData.location.lon,
                                            latitudeDelta: 0.0005,
                                            longitudeDelta: 0.005,
                                        }}
                                    >
                                        <Marker
                                            coordinate={{ latitude: data.transactionData.location.lat, longitude: data.transactionData.location.lon }}
                                            title={data.transactionData.name}
                                        />
                                    </MapView>

                                </View>

                            )}


                        </View>

                    </CustomCard>
                    {data.undo ? (
                        <CustomCard>
                            <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
                                <Feather name='info' size={24} color={'black'} />
                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontFamily: 'Montserrat_400Regular', marginLeft: 10 }}>
                                        {`This split was undone by ${data.undo.userId == data.charger ? chargerData?.firstName : (chargeesData.filter((obj: any) => obj.debitUserId == data.undo.userId)[0] as any)?.userData.firstName} on ${(new Date(data.undo.timestamp)).toDateString()}`}
                                    </Text>

                                </View>

                            </View>

                        </CustomCard>
                    ) : (
                        <GenerateYourShareCard />
                    )}
                    <CustomCard>
                        <View style={{ display: 'flex', backgroundColor: '#FFFFF', flexDirection: 'row', flexGrow: 1 }}>
                            <View style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%' }}>
                                <Text style={{ fontSize: 16, fontFamily: 'Montserrat_400Regular', flexWrap: 'wrap', marginBottom: groupData && "totalCharge" in groupData ? 10 : 0 }}>{groupData ? groupData.name : "Exited"}</Text>
                                {groupData && "totalCharge" in groupData && (
                                    <View style={{ height: 15, width: '100%', borderRadius: 10, backgroundColor: '#F4F4F6', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                                        <View style={{ backgroundColor: '#E0D7FD', borderRadius: 10, width: `${Math.max(groupData.totalCharge / groupData.limit * 100, 5)}%`, height: 13 }} />
                                    </View>
                                )}

                            </View>
                        </View>

                    </CustomCard>
                    <CustomCard>
                        <View style={{ width: '100%', flexDirection: 'row' }}>
                            <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 18 }}>Shares</Text>
                        </View>

                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', flex: 1, marginVertical: 10 }}>
                            <View style={styles.separator} />

                            {chargeesData && chargeesData.map((charge: any) => {
                                return (
                                    <>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 10 }} key={charge.debitUserId}>
                                            <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                                                <UserIcon size={24} userId={charge.debitUserId} />
                                                <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'flex-start', marginLeft: 10 }}>
                                                    <Text style={styles.infoText}>{charge.userData.firstName + " " + charge.userData.lastName}</Text>
                                                </View>

                                            </View>

                                            <Text style={styles.infoText}>{'$' + charge.amount}</Text>

                                        </View>
                                        <View style={styles.separator} />
                                    </>
                                )
                            })}
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 10 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                                    <UserIcon size={24} userId={data.charger} />
                                    <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'flex-start', marginLeft: 10 }}>
                                        <Text style={styles.infoText}>{chargerData.firstName + " " + chargerData.lastName}</Text>
                                    </View>

                                </View>

                                <Text style={styles.infoText}>{'$' + (data.amount - data.charges.reduce((sum: Float, val: any) => sum + parseFloat(val.amount), 0)).toFixed(2)}</Text>

                            </View>
                            <View style={styles.separator} />
                            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', width: '100%', marginVertical: 10 }}>
                                <Text style={styles.infoText}>Total: <Text style={{ fontFamily: 'Montserrat_600SemiBold' }}>{"$" + data.amount.toFixed(2)}</Text></Text>
                            </View>

                        </View>


                    </CustomCard>
                    <View style={{ width: '100%', alignItems: 'center' }}>
                        {undo.undoable && (
                            <>
                                <ActionButton
                                    label="Undo"
                                    soft
                                    onPress={async () => {
                                        setUndoConfirmVisible(true)
                                    }}
                                    disabled={!undo.undoable}
                                />
                                {undo.message && (
                                    <Text style={{ fontFamily: 'Montserrat_400Regular', fontSize: 12, width: 280, textAlign: 'center' }}>{undo.message}</Text>
                                )}
                            </>
                        )}




                    </View>

                    <ConfirmDialog
                        title='Are you sure you want to undo this split?'
                        onConfirm={async () => {
                            setUndoConfirmVisible(false)
                            setLoading(true)
                            await undoSplit(id, token).catch((error) => console.error(error))
                            setLoading(false)
                        }}
                        onCancel={() => setUndoConfirmVisible(false)}
                        visible={undoConfirmVisible}
                    />
                </ScrollView>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#F4F4F6',
    },
    header: {
        backgroundColor: '#FBFBFB',
        width: '100%',
        paddingHorizontal: 20,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    titleContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        margin: 10
    },
    titleText: {
        color: 'black',
        fontSize: 22,
        fontFamily: 'Montserrat_600SemiBold'
    },
    subtitleText: {
        color: 'black',
        fontSize: 14,
        fontFamily: 'Montserrat_500Medium'
    },
    infoContainer: {
        display: 'flex',
        flexDirection: 'column',
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#F4F4F6'
    },
    detailsContainer: {
        width: '100%',
        borderRadius: 10,
        backgroundColor: '#FBFBFB',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        marginVertical: 10

    },
    detailsHeaderContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        alignItems: 'center'
    },
    dateText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Montserrat_400Regular'
    },
    amountText: {
        color: 'black',
        fontSize: 22,
        fontFamily: 'Montserrat_600SemiBold'
    },
    mapContainer: {
        height: 250,
        width: '100%'
    },
    map: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 10
    },
    headerText: {
        marginTop: 20,
        marginBottom: 10,
        fontSize: 20,
        color: 'black',
        fontFamily: "Montserrat_700Bold"
    },
    groupButton: {
        backgroundColor: '#FBFBFB',
        marginVertical: 10,
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        height: 85
    },
    groupButtonText: {
        fontSize: 16,
        color: 'black',
        fontFamily: 'Montserrat_400Regular'
    },
    modalStyle: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
    },
    splitContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 20,
        width: '100%',
        flex: 1
    },
    splitButton: {
        borderRadius: 10,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15
    },
    splitButtonText: {
        fontFamily: 'Montserrat_700Bold',
        fontSize: 20

    },
    separator: {
        marginVertical: 2,
        height: 1,
        width: '100%',
        backgroundColor: '#E3E3E3'
    },
    infoText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 16,
    }

})