import React from 'react';
import auth from '@react-native-firebase/auth'
import {router} from 'expo-router';

export async function signInUser(email:string, password:string) {
    await auth().signInWithEmailAndPassword(email, password)
        .then(user => {
            if (user) {
                console.log(user)
                router.replace("/")
            }
        }).catch(error => {
            alert(error.message)
        })
}
