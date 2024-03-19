import React from 'react';
import { Modal, View, ActivityIndicator } from 'react-native';

type LoadingModalProps = {
    loading: boolean
}

export default function LoadingModal({ loading }: LoadingModalProps) {

    return (
        <Modal
            animationType='fade'
            transparent={true}
            visible={loading}
        >
            <View
                style={{
                    flex: 1, 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    backgroundColor: 'rgba(244, 244, 244, 0.5)', 
                    paddingHorizontal: 20 
                }}
            >
                <ActivityIndicator size="large" color="#7045F8" />
            </View>

        </Modal>

    )

}


