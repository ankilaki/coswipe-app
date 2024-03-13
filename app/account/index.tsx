import { signOut } from 'firebase/auth';
import React from 'react'; 
import { SafeAreaView, View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
const {auth} = require('@/firebaseConfig.native');


export default function AccountsScreen() {

    function handlePress() { 
        signOut(auth).catch((error) => {
          console.error(error)
        })
    
      }
    return (
        <View>
            <TouchableOpacity onPress={() => handlePress()}>
                <Text>Sign Out</Text>
            </TouchableOpacity>
        </View>
    )
}