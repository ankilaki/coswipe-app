import React from 'react';
import { View, Text, StyleSheet, Image, Modal, FlatList, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDataStore, useUserStore } from '@/store/store';
import MapView, { Marker } from 'react-native-maps';
import { createSplit } from '@/util/apiFunctions';
import { router } from 'expo-router';
import CustomCard from '@/components/CustomCard';
import ActionButton from '@/components/ActionButton';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';


export default function transactionsId() {
    const { id } = useLocalSearchParams<any>()

    const token = useUserStore((state: any) => state.token)
    const data = useDataStore((state: any) => state.transactionData[id])
    const groupData = useDataStore((state: any) => state.groupData)

    const [modalVisible, setModalVisible] = React.useState(false);
    const [formattedGroupData, setFormattedGroupData] = React.useState<Array<Object>>([])
    const [selectedGroup, setSelectedGroup] = React.useState<string | null>(null)
    const [loading, setLoading] = React.useState(false)

    async function handlePress() {
        if (selectedGroup) {
            setLoading(true)
            await createSplit(selectedGroup, id, data.cardId, token).then((res) => console.log(res)).catch((err) => {
             alert(err.response.data)   
            })
            setLoading(false)
            router.navigate("/")
        }

    }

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
            <CustomSafeAreaView style={styles.header}>
                <Image
                    style={{ height: 50, width: 50, margin: 10, borderRadius: 10 }}
                    source={{
                        uri: data.logo_url ? data.logo_url : data.personal_finance_category_icon_url
                    }} />
                <View style={styles.titleContainer}>
                    {data.category && (<Text style={styles.subtitleText}>{data.category[data.category.length - 1].toUpperCase()}</Text>)}
                    <Text style={styles.titleText}>{data.name}</Text>
                </View>
            </CustomSafeAreaView>
            <ScrollView style={styles.scrollContainer}>
                <CustomCard borderless>
                    <View style={styles.detailsHeaderContainer}>
                        <Text style={styles.dateText}>{data.date}</Text>
                        <Text style={styles.amountText}>{'$' + data.amount}</Text>
                    </View>
                    {data.location.lat !== null && (
                        <View style={styles.mapContainer}>
                            <MapView
                                style={styles.map}
                                pitchEnabled={false}
                                rotateEnabled={false}
                                scrollEnabled={false}
                                zoomEnabled={false}
                                initialRegion={{
                                    latitude: data.location.lat,
                                    longitude: data.location.lon,
                                    latitudeDelta: 0.0005,
                                    longitudeDelta: 0.005,
                                }}
                            >
                                <Marker
                                    coordinate={{ latitude: data.location.lat, longitude: data.location.lon }}
                                    title={data.name}
                                />
                            </MapView>

                        </View>

                    )}
                </CustomCard>
                <View>
                    <Text style={styles.headerText}>
                        Select a Group

                    </Text>
                    <CustomCard borderless>

                    
                    {selectedGroup ? (
                        <GroupCard
                            id={selectedGroup}
                            onPress={() => setModalVisible(true)}
                        />
                    ) : (
                        <TouchableOpacity
                            style={styles.groupButton}
                            onPress={() => setModalVisible(true)}
                        >
                            <Text style={styles.groupButtonText}> Tap </Text>
                        </TouchableOpacity>
                    )}
                    </CustomCard>

                </View>
            </ScrollView>



            <View style={styles.splitContainer}>
                <ActionButton label='Split' onPress={() => handlePress()} disabled={selectedGroup == null}/>
            </View>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
            >
                <View style={{ ...styles.container, ...styles.modalStyle }}>
                    <CustomSafeAreaView style={{ display: 'flex', flexDirection: 'row', padding: 20 }}>
                        <Text style={styles.headerText}>Select a Group</Text>
                    </CustomSafeAreaView>
                    <FlatList
                        data={formattedGroupData.filter((group: any) => group.active)}
                        style={{ flex: 1, width: '100%' }}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }: any) => {

                            return (
                                <GroupCard
                                    id={item.groupId}
                                    onPress={() => {
                                        setSelectedGroup(item.groupId)
                                        setModalVisible(false)
                                    }}
                                />
                            )
                        }}
                    />

                </View>

            </Modal>
            <Modal
                animationType='fade'
                transparent={true}
                visible={loading}
            >
                <View
                    style={{ ...styles.container, justifyContent: 'center', backgroundColor: 'rgba(244, 244, 244, 0.5)', paddingHorizontal: 20 }}
                >
                    <ActivityIndicator size="large" color="#7045F8" />
                </View>

            </Modal>
        </View>
    )
}

function GroupCard(props: any) {

    const item = useDataStore((state: any) => state.groupData[props.id])

    return (
        <TouchableOpacity
            style={{ display: 'flex', height: 60, width: '100%', flexDirection: 'row', borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', overflow: 'hidden' }}
            onPress={() => props.onPress()}
        >
            <View style={{ display: 'flex', height: '100%', padding: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', flexGrow: 1 }}>
                <View style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF', width: '100%' }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Montserrat_400Regular', flexWrap: 'wrap', flexGrow: 1 }}>{item.name}</Text>
                    <View style={{ height: 15, width: '100%', borderRadius: 10, backgroundColor: '#E3E3E3', padding: 2, display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
                        <View style={{ backgroundColor: '#E0D7FD', borderRadius: 10, width: `${Math.max(item.totalCharge / item.limit * 100, 5)}%`, height: 13 }} />
                    </View>
                </View>
            </View>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: 20
    },
    scrollContainer: {
        flex: 1,
        flexDirection: 'column',
        flexGrow: 1,
        width: '100%', paddingHorizontal: 25, 
        backgroundColor: '#F4F4F6', 
        paddingVertical: 25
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
        justifyContent: 'center', backgroundColor: '#F4F4F6',
        flex: 1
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
        alignItems: 'flex-end'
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
        fontSize: 18,
        color: 'black',
        fontFamily: "Montserrat_500Medium"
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
    modalStyle: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
    },
    splitContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        width: '100%',
        backgroundColor: '#F4F4F6'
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

    }

})