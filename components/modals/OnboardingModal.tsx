import { usePersistStore } from '@/store/store';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { View, Modal, Text, TouchableOpacity, Image } from 'react-native'
import ActionButton from '../ActionButton';
import { router } from 'expo-router';



export default function OnboardingModal() {

    const [onboarded, setOnboarded] = usePersistStore((state: any) => [state.onboarded, state.setOnboarded])
    const [index, setIndex] = React.useState(1)

    React.useEffect(() => {
        setIndex(1)
    }, [onboarded])

    return (
        <Modal animationType='slide' visible={!onboarded} transparent={true}>
            <View style={{ flex: 1, backgroundColor: 'rgba(200, 200, 200, 0.8)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }}>
                <View style={{ backgroundColor: 'white', width: '100%', height: '70%', borderRadius: 10, padding: 20, alignItems: 'center' }}>
                    {index == 1 && (
                        <>
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                                <Image source={require('@/assets/images/onboarding/onboarding1.png')} style={{height: 280}} resizeMode='contain'/>
                            </View>
                            <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 20 }}>Create a Group</Text>
                            <Text style={{ fontFamily: 'Montserrat_400Regular', marginTop: 5 }}>Set a maximum limit and control who can charge the group</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20 }} onPress={() => setIndex(index + 1)}>
                                <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 18, color: '#7045F8' }}>Next</Text>
                                <Feather name='chevron-right' color={'#7045F8'} size={20} />
                            </TouchableOpacity>
                        </>
                    )}
                    {index == 2 && (
                        <>
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Image source={require('@/assets/images/onboarding/onboarding2.png')} style={{ width: 280 }} resizeMode='contain' />
                            </View>
                            <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 20 }}>Add your Friends</Text>
                            <Text style={{ fontFamily: 'Montserrat_400Regular', marginTop: 5 }}>All members of the group will be charged evenly after creating a split</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20 }} onPress={() => setIndex(index + 1)}>
                                <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 18, color: '#7045F8' }}>Next</Text>
                                <Feather name='chevron-right' color={'#7045F8'} size={20} />
                            </TouchableOpacity>
                        </>
                    )}
                    {index == 3 && (
                        <>
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Image source={require('@/assets/images/onboarding/onboarding3.png')} style={{ width: 280 }} resizeMode='contain' />
                            </View>
                            <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 20 }}>Split Transactions</Text>
                            <Text style={{ fontFamily: 'Montserrat_400Regular', marginTop: 5 }}>Split a card transaction after connecting your credit card or input a cash transaction</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20 }} onPress={() => setIndex(index + 1)}>
                                <Text style={{ fontFamily: 'Montserrat_500Medium', fontSize: 18, color: '#7045F8' }}>Next</Text>
                                <Feather name='chevron-right' color={'#7045F8'} size={20} />
                            </TouchableOpacity>
                        </>
                    )}
                    {index == 4 && (
                        <>
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Image source={require('@/assets/images/onboarding/onboarding4.png')} style={{ width: 280 }} resizeMode='contain' />
                            </View>
                            <ActionButton label='Get Started' onPress={() => {
                                setOnboarded(true)
                            }}/>
                        </>
                    )}

                </View>
            </View>

        </Modal>
    )
}