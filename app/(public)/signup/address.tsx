import CustomTextInput from '@/components/CustomTextInput';
import React from 'react';
import { KeyboardAvoidingView, View, Text, StyleSheet, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSignUpStore } from '@/store/store';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';


export default function Address() {

    const [address, setAddress] = useSignUpStore((state: any) => [state.address, state.setAddress])
    const [error, setError] = React.useState<any>({ address1: null, city: null, state: null, zip: null });
    const isFirstRenderAddress1 = React.useRef(true);
    const isFirstRenderCity = React.useRef(true);
    const isFirstRenderState = React.useRef(true);
    const isFirstRenderZip = React.useRef(true);

    React.useEffect(() => {
        if (isFirstRenderAddress1.current) {
            isFirstRenderAddress1.current = false;
            return; // Skip the effect during the initial mount
        }

        setError({
            ...error,
            address1: address.address1.length < 5 ? "Address Line 1 must be at least 5 characters" : null,
        });
    }, [address.address1]);
    React.useEffect(() => {
        if (isFirstRenderCity.current) {
            isFirstRenderCity.current = false;
            return; // Skip the effect during the initial mount
        }

        setError({
            ...error,
            city: address.city.length < 2 ? "City must be at least 2 characters" : null,
        });
    }, [address.city]);
    React.useEffect(() => {
        if (isFirstRenderState.current) {
            isFirstRenderState.current = false;
            return; // Skip the effect during the initial mount
        }

        setError({
            ...error,
            state: !states.includes(address.state) ? "Must be a valid state. Ex: Texas" : null,
        });
    }, [address.state]);
    React.useEffect(() => {
        if (isFirstRenderZip.current) {
            isFirstRenderZip.current = false;
            return; // Skip the effect during the initial mount
        }

        setError({
            ...error,
            zip: address.zip.length != 5 ? "Zipcode must be 5 digits" : null,
        });
    }, [address.zip]);

    async function handlePress() {
        if (Object.values(error).reduce((prev, curr) => prev && !curr, true) && address.zip) {
            router.navigate({
                pathname: '/signup/emailpassword',
            })
        }
    }

    return (
        <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <CustomSafeAreaView style={styles.container}>
                <Feather name='chevron-left' size={24} onPress={() => router.navigate({
                    pathname: '/signup/phone'
                })} />
            </CustomSafeAreaView>
            <Text style={styles.header}>Address</Text>
            {/* <ScrollView contentContainerStyle={styles.contentContainer} keyboardShouldPersistTaps="handled"> */}
            <View style={styles.contentContainer}>
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({ ...address, address1: s })}
                    placeholder='Address Line 1'
                    secureTextEntry={false}
                    textContentType={'streetAddressLine1'}
                    keyboardType={'default'}
                    value={address.address1}
                />
                {error.address1 && (<View style={{width: 280}}><Text style={styles.errorText}>{error.address1}</Text></View>)}
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({ ...address, address2: s })}
                    placeholder='Address Line 2'
                    secureTextEntry={false}
                    textContentType={'streetAddressLine2'}
                    keyboardType={'default'}
                    value={address.address2}
                />
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({ ...address, city: s })}
                    placeholder='City'
                    secureTextEntry={false}
                    textContentType={'addressCity'}
                    keyboardType={'default'}
                    value={address.city}
                />
                {error.city && (<View style={{width: 280}}><Text style={styles.errorText}>{error.city}</Text></View>)}
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({ ...address, state: s })}
                    placeholder='State'
                    secureTextEntry={false}
                    textContentType={'addressState'}
                    keyboardType={'default'}
                    value={address.state}
                />
                {error.state && (<View style={{width: 280}}><Text style={styles.errorText}>{error.state}</Text></View>)}
                <CustomTextInput
                    onChangeText={(s: string) => setAddress({ ...address, zip: s })}
                    placeholder='Zipcode'
                    secureTextEntry={false}
                    textContentType={'postalCode'}
                    keyboardType={'numeric'}
                    value={address.zip}
                />
                {error.zip && (<View style={{width: 280}}><Text style={styles.errorText}>{error.zip}</Text></View>)}

            {/* </ScrollView> */}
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

const states = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming"
];