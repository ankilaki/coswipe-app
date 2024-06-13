import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSignUpStore } from '@/store/store';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';


export default function Phone() {

    const setPhone = useSignUpStore((state: any) => state.setPhone)
    const phone = useSignUpStore((state: any) => state.phone)
    const [error, setError] = React.useState<string | null>(null)
    const isFirstRenderPhone = React.useRef(true)


    React.useEffect(() => {
        if (isFirstRenderPhone.current) {
            isFirstRenderPhone.current = false;
            return;
        }

        let formattedPhoneNumber = phone.replace(/\D/g, '');

        // Check if the phone number starts with a '+' and remove it to avoid duplication
        if (phone.startsWith('+')) {
          formattedPhoneNumber = formattedPhoneNumber.slice(1);
        }
        

        setError(formattedPhoneNumber.length != 10  ? "Phone number must be 10 digits long" : null);
    }, [phone]);

    async function handlePress() {
        if (!error) {
            router.navigate({
                pathname: '/signup/address',
            })
        }
    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}>
            <CustomSafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate({
                    pathname: '/signup/'
                })} />
            </CustomSafeAreaView>
            <Text style={styles.header}>Phone</Text>
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setPhone(s)}
                    placeholder='Phone'
                    secureTextEntry={false}
                    textContentType={'telephoneNumber'}
                    keyboardType={'numeric'}
                    value={phone}
                />
                {error && (<View style={{width: 280}}><Text style={styles.errorText}>{error}</Text></View>)}
            </View>
            <TouchableOpacity style={styles.nextButton} onPress={() => handlePress()} >
                <Text style={styles.nextText}  >Next</Text>
                <Feather name='chevron-right' color='#7045F8' size={24} />
            </TouchableOpacity>

        </KeyboardAvoidingView>
    )

}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    container: {
        alignItems: 'flex-start',
        paddingHorizontal: 10,
        width: '100%'
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    header: {
        fontFamily: 'Montserrat_500Medium',
        fontSize: 32,
        color: 'black'
    },
    buttonContainer: {
        paddingTop: 10,
        paddingBottom: 10
    },
    nextButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 10,
        margin: 10,
        marginBottom: 30,
        flexDirection: 'row'
    },
    nextText: {
        fontFamily: 'Montserrat_500Medium',
        color: '#7045F8',
        fontSize: 20
    },
    errorText: {
        fontFamily: 'Montserrat_400Regular',
        fontSize: 14,
        color: '#7045F8'
    }
})

