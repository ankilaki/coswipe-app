import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import CustomTextInput from '@/components/CustomTextInput';
import { Feather } from '@expo/vector-icons';
import { useHeaderHeight } from '@react-navigation/elements';
import { useCreateGroupStore } from '@/store/store';


export default function CreateGroupSetControls() {
 
    const height = useHeaderHeight()
    const [monthly, setMonthly] = useCreateGroupStore((state: any) => [state.monthly, state.setMonthly])
    const [limit, setLimit] = useCreateGroupStore((state: any) => [state.limit, state.setLimit])

    const limitInterval = 100
    const maxLimit = 3000
    const minLimit = 100

    return (
        <KeyboardAvoidingView style={styles.container}  behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={height * 1.3}>
            <View style={styles.rowContainer}>
                <Text style={styles.headerText}>Set Controls</Text>
            </View>
            <View style={{...styles.rowContainer, justifyContent: 'center', marginTop: 20}}>
                <TouchableOpacity
                    style={styles.limitButtonContainer}
                    onPress={() => setLimit(Math.max(minLimit, limit - limitInterval))}
                    disabled={limit <= minLimit}
                >
                    <Feather name='minus' size={24} color='black'/>
                </TouchableOpacity>

                <Text style={styles.limitText}>{`$${limit} Limit`}</Text>

                <TouchableOpacity
                    style={styles.limitButtonContainer}
                    onPress={() => setLimit(Math.min(maxLimit, limit + limitInterval))}
                    disabled={limit >= maxLimit}
                >
                    <Feather name='plus' size={24} color='black'/>
                </TouchableOpacity>
            </View>
            <View style={styles.rowContainer}>
            <TouchableOpacity
                onPress={() => setMonthly(false)}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 10,
                  marginHorizontal: 10,
                  flex: 1,
                  borderRadius: 10,
                  backgroundColor: !monthly ? '#E0D7FD' : '#FFFFFF'
                }}
              >
                <Text
                  style={{ fontFamily: 'Montserrat_400Regular' }}
                >
                  One-Time
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setMonthly(true)}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 10,
                  marginHorizontal: 10,
                  flex: 1,
                  borderRadius: 10,
                  backgroundColor: monthly ? '#E0D7FD' : '#FFFFFF'
                }}
              >
                <Text
                  style={{ fontFamily: 'Montserrat_400Regular' }}
                >
                  Monthly
                </Text>
              </TouchableOpacity>

            </View>
            <View style={styles.rowContainer}>
                {monthly ? (
                    <Text style={styles.descriptionText}>
                        Monthly limits control how much your group spends every month
                    </Text>
                ): (
                    <Text style={styles.descriptionText}>
                        One-Time limits set a hard limit for the total group expenditure. 
                    </Text>

                )}
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button}>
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
    rowContainer: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: 20, 
        alignItems: 'center'
    },
    headerText: {
        fontFamily: 'Montserrat_600SemiBold',
        fontSize: 20
    }, 
    buttonContainer: {
        flexGrow: 1,
        alignItems: 'center', 
        marginVertical: 20, 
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
    descriptionText: {
        fontSize: 14, 
        fontFamily: 'Montserrat_400Regular'
    }, 
    limitButtonContainer: {
        height: 35, 
        width: 35, 
        borderRadius: 35, 
        backgroundColor: '#F4F4F6', 
        justifyContent:'center', 
        alignItems: 'center'
    }, 
    limitText: {
        fontSize: 20, 
        fontFamily: 'Montserrat_400Regular', 
        marginHorizontal: 20
    }
})