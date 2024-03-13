import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import MapView, { Marker } from 'react-native-maps';
import { router } from 'expo-router';
import { getGroupData, getUserData } from '@/util/apiFunctions';
import { Float } from 'react-native/Libraries/Types/CodegenTypes';
import CustomCard from '@/components/CustomCard';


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
    const [loading, setLoading] = React.useState(true)
    const [groupData, setGroupData] = React.useState(cacheGroupData)

    React.useEffect(() => {
        async function doEffect() {
            setLoading(true)
            if (data.charger == userId) {
                setChargerData(userData)
            } else {
                setChargerData(await getUserData(data.charger, token))
            }

            if (data.chargees.length > 0) {
                setChargeesData(await Promise.all(data.charges.map(async (charge: any) => {
                    return {
                        ...charge,
                        userData: await getUserData(charge.debitUserId, token)
                    }
                })))
            }

            if (!(data.groupId in allGroupData)) {
                setGroupData(await getGroupData(data.groupId, token))
            }
            setLoading(false)
        }

        doEffect()

    }, [])


    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.header}>
                <Image
                    style={{ height: 65, width: 65, margin: 10, borderRadius: 10 }}
                    source={{
                        uri: data.transactionData.logo_url ? data.transactionData.logo_url : data.transactionData.personal_finance_category_icon_url
                    }} />
                <View style={styles.titleContainer}>
                    <Text style={styles.subtitleText}>{data.transactionData.category[data.transactionData.category.length - 1].toUpperCase()}</Text>
                    <Text style={styles.titleText}>{data.transactionData.merchant_name}</Text>
                </View>
            </SafeAreaView>
            {loading ? (
                <View style={{ ...styles.infoContainer, alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.infoContainer}>
                    <CustomCard borderless>
                        <View style={styles.detailsHeaderContainer}>
                            <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={styles.subtitleText}>{chargerData.firstName.charAt(0).toUpperCase() + chargerData.lastName.charAt(0).toUpperCase()}</Text>
                            </View>
                            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', flex: 1, paddingHorizontal: 5, height: 40 }}>
                                <Text style={styles.dateText}>{chargerData.firstName}</Text>
                                <Text style={styles.dateText}>{chargerData.lastName}</Text>
                            </View>
                            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <Text style={styles.dateText}>{data.transactionData.date}</Text>
                                <Text style={styles.amountText}>{'$' + data.transactionData.amount}</Text>
                            </View>

                        </View>
                        {data.transactionData.location.lat !== null && (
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
                                        title={data.transactionData.merchant_name}
                                    />
                                </MapView>

                            </View>

                        )}
                    </CustomCard>
                    <CustomCard>
                        <View style={{ display: 'flex', height: 60, backgroundColor: '#FFFFF', flexDirection: 'row', flexGrow: 1 }}>
                            <View style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF', width: '100%' }}>
                                <Text style={{ fontSize: 20, fontFamily: 'Montserrat_700Bold', flexWrap: 'wrap', marginBottom: 10 }}>{groupData.name}</Text>
                                {"totalCharge" in groupData && (
                                    <View style={{ height: 15, width: '100%', borderRadius: 10, backgroundColor: '#E3E3E3', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                                        <View style={{ backgroundColor: '#63BB30', borderRadius: 10, width: `${Math.max(groupData.totalCharge / groupData.limit * 100, 5)}%`, height: 13 }} />
                                    </View>
                                )}

                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', flex: 1, marginVertical: 10 }}>
                            {chargeesData.map((charge: any) => {
                                console.log(charge)
                                return (
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 10 }}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                                            <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <Text style={styles.subtitleText}>{charge.userData.firstName.charAt(0).toUpperCase() + charge.userData.lastName.charAt(0).toUpperCase()}</Text>
                                            </View>
                                            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'flex-start', marginLeft: 5 }}>
                                                <Text style={styles.dateText}>{charge.userData.firstName}</Text>
                                                <Text style={styles.dateText}>{charge.userData.lastName}</Text>
                                            </View>

                                        </View>

                                        <Text style={{
                                            color: 'black',
                                            fontSize: 24,
                                            fontFamily: 'Montserrat_500Medium'
                                        }}>{'-$' + charge.amount}</Text>

                                    </View>
                                )
                            })}

                        </View>
                        <View style={styles.separator} />
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 10 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                                <View style={{ height: 50, width: 50, borderRadius: 50, backgroundColor: '#E0D7FD', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={styles.subtitleText}>{chargerData.firstName.charAt(0).toUpperCase() + chargerData.lastName.charAt(0).toUpperCase()}</Text>
                                </View>
                                <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'flex-start', marginLeft: 5 }}>
                                    <Text style={styles.dateText}>{chargerData.firstName}</Text>
                                    <Text style={styles.dateText}>{chargerData.lastName}</Text>
                                </View>

                            </View>

                            <Text style={{
                                color: 'black',
                                fontSize: 24,
                                fontFamily: 'Montserrat_500Medium'
                            }}>{'+$' + data.charges.reduce((sum: Float, val: any) => sum + parseFloat(val.amount), 0)}</Text>

                        </View>

                    </CustomCard>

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
        padding: 20,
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
        fontSize: 28,
        fontFamily: 'Montserrat_700Bold'
    },
    subtitleText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Montserrat_700Bold'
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
        fontSize: 28,
        fontFamily: 'Montserrat_700Bold'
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