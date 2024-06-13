import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { router, useGlobalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSignUpStore } from '@/store/store';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';

export default function Signup() {
    const [firstName, setFirstName] = useSignUpStore((state: any) => [state.firstName, state.setFirstName])
    const [lastName, setLastName] = useSignUpStore((state: any) => [state.lastName, state.setLastName])
    const [error, setError] = React.useState<any>({ firstName: null, lastName: null });
    const isFirstRenderFirstName = React.useRef(true);
    const isFirstRenderLastName = React.useRef(true);

    React.useEffect(() => {
      if (isFirstRenderFirstName.current) {
        isFirstRenderFirstName.current = false;
        return; // Skip the effect during the initial mount
      }

      setError({
        ...error,
        firstName: firstName.length < 2 ? "First name must be at least 2 characters" : null,
      });
    }, [firstName]);

    React.useEffect(() => {
        if (isFirstRenderLastName.current) {
            isFirstRenderLastName.current = false;
          return; // Skip the effect during the initial mount
        }
  
        setError({
          ...error,
          lastName: lastName.length < 2 ? "Last name must be at least 2 characters" : null
        });
      }, [lastName]);


    async function handlePress() {
        if (firstName.length >= 2 && lastName.length >= 2) {
            router.navigate({
                pathname: '/signup/phone',
            })
        }
    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}>
            <CustomSafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate("/")} />
            </CustomSafeAreaView>
            <Text style={styles.header}>What's your Legal Name?</Text>
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setFirstName(s)}
                    placeholder='First Name'
                    secureTextEntry={false}
                    textContentType={'givenName'}
                    value={firstName}
                />
                {error.firstName && (<View style={{width: 280}}><Text style={styles.errorText}>{error.firstName}</Text></View>)}
                <CustomTextInput
                    onChangeText={(s: string) => setLastName(s)}
                    placeholder='Last Name'
                    secureTextEntry={false}
                    textContentType={'familyName'}
                    value={lastName}
                />
                {error.lastName && (<View style={{width: 280}}><Text style={styles.errorText}>{error.lastName}</Text></View>)}

            </View>
            <TouchableOpacity style={styles.nextButton} onPress={() => handlePress()}>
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
        color: '#7045F8',
    }
})