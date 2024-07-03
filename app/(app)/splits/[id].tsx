import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator } from 'react-native';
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


export default function SplitIdScreen() {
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
                message: "You will be able to undo this transaction as long as the group is active."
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
                    message: "You will be able to undo this transaction as long as the group is active."
                })
            } else {
                setUndo({
                    undoable: false
                })
            }
        }



    }, [data])


    return (
        <View style={styles.container}>
            <CustomSafeAreaView style={styles.header}>
                {data.transactionData.logo_url || data.transactionData.personal_finance_category_icon_url ? (
                    <Image
                        style={{ height: 50, width: 50, margin: 10, borderRadius: 10 }}
                        source={{
                            uri: data.transactionData.logo_url ? data.transactionData.logo_url : data.transactionData.personal_finance_category_icon_url
                        }}
                    />
                ) : (
                    <View style={{ height: 50, width: 50, justifyContent: 'center', alignItems: 'center', margin: 10 }}>
                        <Feather name='dollar-sign' size={40} color='black' />
                    </View>

                )}
                <View style={styles.titleContainer}>
                    <Text style={styles.subtitleText}>{data.transactionData.category && data.transactionData.category[data.transactionData.category.length - 1].toUpperCase()}</Text>
                    <Text style={styles.titleText}>{data.transactionData.name}</Text>
                </View>
            </CustomSafeAreaView>
            {loading ? (
                <View style={{ ...styles.infoContainer, alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.infoContainer}>
                    <CustomCard borderless>
                        <View style={styles.detailsHeaderContainer}>
                            <UserIcon size={40} userId={data.charger} />
                            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', flex: 1, paddingHorizontal: 5, height: 40 }}>
                                <Text style={styles.dateText}>{chargerData.firstName}</Text>
                                <Text style={styles.dateText}>{chargerData.lastName}</Text>
                            </View>
                            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <Text style={styles.dateText}>{data.transactionData.date}</Text>
                                <Text style={styles.amountText}>{'$' + parseFloat(data.amount).toFixed(2)}</Text>
                            </View>

                        </View>
                        {data.transactionData.location && data.transactionData.location.lat !== null && (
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
                    </CustomCard>
                    {data.undo && (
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
                    )}
                    <CustomCard>
                        <View style={{ display: 'flex', height: 60, backgroundColor: '#FFFFF', flexDirection: 'row', flexGrow: 1 }}>
                            <View style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%' }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Montserrat_400Regular', flexWrap: 'wrap', marginBottom: 10 }}>{groupData ? groupData.name : "Exited"}</Text>
                                {groupData && "totalCharge" in groupData && (
                                    <View style={{ height: 15, width: '100%', borderRadius: 10, backgroundColor: '#F4F4F6', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                                        <View style={{ backgroundColor: '#E0D7FD', borderRadius: 10, width: `${Math.max(groupData.totalCharge / groupData.limit * 100, 5)}%`, height: 13 }} />
                                    </View>
                                )}

                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', flex: 1, marginVertical: 10 }}>
                            {chargeesData.map((charge: any) => {
                                return (
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 10 }} key={charge.debitUserId}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                                            <UserIcon size={40} userId={charge.debitUserId} />
                                            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'flex-start', marginLeft: 5 }}>
                                                <Text style={styles.dateText}>{charge.userData.firstName}</Text>
                                                <Text style={styles.dateText}>{charge.userData.lastName}</Text>
                                            </View>

                                        </View>

                                        <Text style={{
                                            color: 'black',
                                            fontSize: 18,
                                            fontFamily: 'Montserrat_400Regular'
                                        }}>{'-$' + charge.amount}</Text>

                                    </View>
                                )
                            })}

                        </View>
                        <View style={styles.separator} />
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 10 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                                <UserIcon size={40} userId={data.charger} />
                                <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'flex-start', marginLeft: 5 }}>
                                    <Text style={styles.dateText}>{chargerData.firstName}</Text>
                                    <Text style={styles.dateText}>{chargerData.lastName}</Text>
                                </View>

                            </View>

                            <Text style={{
                                color: 'black',
                                fontSize: 18,
                                fontFamily: 'Montserrat_400Regular'
                            }}>{'+$' + data.charges.reduce((sum: Float, val: any) => sum + parseFloat(val.amount), 0)}</Text>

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

})