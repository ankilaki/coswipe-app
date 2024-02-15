import React from 'react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import {router} from 'expo-router';

export async function signInUser(email:string, password:string) {
    await signInWithEmailAndPassword(getAuth(), email, password)
        .then(user => {
            if (user) {
                console.log(user)
                router.replace("/")
            }
        }).catch(error => {
            alert(error.message)
        })
}
