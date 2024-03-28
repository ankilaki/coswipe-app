import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Touchable } from 'react-native';

type ActionButtonProps = {
    label: string
    disabled?: boolean,
    soft?: boolean,
    onPress: () => void
}

export default function ActionButton({ label, onPress, disabled, soft }: ActionButtonProps) {
    if (soft) {
        return (
            <TouchableOpacity onPress={() => onPress()} style={{ ...styles.container, backgroundColor: '#E0D7FD' }} disabled={disabled}>
                <Text style={{ ...styles.labelText, color: 'black', fontFamily: 'Montserrat_400Regular', fontSize: 16 }}>{label}</Text>
            </TouchableOpacity>
        )


    }
    return (
        <TouchableOpacity onPress={() => onPress()} style={{ ...styles.container, backgroundColor: disabled ? '#FBFBFB' : '#7045F8' }} disabled={disabled}>
            <Text style={{ ...styles.labelText, color: disabled ? '#E3E3E3' : 'white' }}>{label}</Text>
        </TouchableOpacity>

    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        backgroundColor: '#7045F8',
        width: 300,
        borderRadius: 10,
        marginVertical: 10
    },
    labelText: {
        color: 'white',
        fontFamily: 'Montserrat_500Medium',
        fontSize: 18
    }
})