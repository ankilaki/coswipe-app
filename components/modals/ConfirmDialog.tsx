import React from 'react';
import { View, Modal, Text, TouchableOpacity, Image } from 'react-native'



type ConfirmDialogProps = {
    visible: boolean
    onConfirm: Function
    onCancel: Function
    title: string
}

export default function ConfirmDialog(props: ConfirmDialogProps) {


    return (
        <Modal animationType='fade' visible={props.visible} transparent={true}>
            <View style={{ flex: 1, backgroundColor: 'rgba(200, 200, 200, 0.8)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }}>
                <View style={{ backgroundColor: 'white', width: '100%', borderRadius: 10, padding: 20, alignItems: 'center' }}>
                    <Text style={{fontFamily: 'Montserrat_500Medium', fontSize: 16, marginBottom: 30}}>{props.title}</Text>
                    <View style={{width: '100%', flexDirection: 'row', alignItems: 'center'}}>
                        <TouchableOpacity
                            style={{
                                flex: 1, 
                                backgroundColor: '#F4F4F6',
                                borderRadius: 10, 
                                padding: 10, 
                                marginRight: 5, 
                                justifyContent: 'center', 
                                alignItems: 'center'
                            }}
                            onPress={() => props.onCancel()}
                        >
                            <Text style={{fontFamily: 'Montserrat_400Regular'}}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{
                                flex: 1, 
                                backgroundColor: '#7045F8',
                                borderRadius: 10, 
                                padding: 10, 
                                marginLeft: 5,  
                                justifyContent: 'center', 
                                alignItems: 'center'
                            }}
                            onPress={() => props.onConfirm()}
                        >
                            <Text style={{fontFamily: 'Montserrat_400Regular', color: 'white'}}>Confirm</Text>
                        </TouchableOpacity>

                    </View>
                    
                </View>
            </View>

        </Modal>
    )
}