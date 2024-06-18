import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import CustomTextInput from '@/components/CustomTextInput';
import { Feather } from '@expo/vector-icons';
import { useHeaderHeight } from '@react-navigation/elements';
import { useCreateGroupStore } from '@/store/store';


export default function CreateGroupChooseName() {
 
    const height = useHeaderHeight()
    const [name, setName] = useCreateGroupStore((state: any) => [state.name, state.setName])
    const [error, setError] = React.useState<string | null>(null)

    async function handlePress() {
        setError(null)
        if (name.length < 2) {
            setError("Group name must be at least 2 characters")
        } else { 
            router.push("/groups/create/setcontrols")
        }
    }

    return (
        <KeyboardAvoidingView style={styles.container}  behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={height * 1.3}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Choose a Name</Text>
            </View>
            <CustomTextInput
                onChangeText={(s: string) => setName(s)}
                placeholder="Name"
                textContentType="none"
                maxLength={25}
            />
            <Text style={styles.errorText}>{error}</Text>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => handlePress()}>
                    <Text style={styles.buttonText}>{'Continue'}</Text>
                    <Feather name='chevron-right' size={16} color={'#7045F8'}/>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        padding: 25,
        backgroundColor: '#FFFFFF'
    },
    headerContainer: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: 20
    },
    headerText: {
        fontFamily: 'Montserrat_600SemiBold',
        fontSize: 20
    }, 
    buttonContainer: {
        flexGrow: 1,
        alignItems: 'center', 
        marginTop: 20, 
        marginBottom: 40,  
        justifyContent: 'flex-end'
    }, 
    button: {
        flexDirection: 'row', 
        alignItems: 'center'
    },
    buttonText: {
        fontFamily: 'Montserrat_400Regular', 
        fontSize: 16, 
        color: '#7045F8'
    }, 
    errorText: {
        fontSize: 14, 
        fontFamily: 'Montserrat_400Regular', 
        color: '#7045F8'
    }
})