import { useDataStore, useUserStore } from '@/store/store';
import { getUserData } from '@/util/apiFunctions';
import { User, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import React from 'react';
import {router} from 'expo-router'


const { auth, db } = require('@/firebaseConfig.native')

export const AuthContext = React.createContext<{
    userId?: string | null;
    loading: boolean;
}>({
    userId: null,
    loading: false,
});

export function useSession() {
    const value = React.useContext(AuthContext);
    return value;
}

export const SessionProvider = ({ children }: any) => {

    const [loading, setLoading] = React.useState(true);
    const setUserStore = useUserStore((state: any) => state.setUser)
    const setEmailVerified = useUserStore((state: any) => state.setEmailVerified)
    const clearDataStore = useDataStore((state: any) => state.clear)
    const [user, setUser] = React.useState<any>(null)
    const [unsubUserDoc, setUnsubUserDoc] = React.useState<Function>(() => () => console.log("Ran Unsub"))

    React.useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
            console.log("Auth State Changed")
            try {

                if (user) {
                    console.log(user)
                    const uid = user.uid
                    const token = await user.getIdToken()
                    const data = await getUserData(uid, token)
                    setEmailVerified(user.emailVerified)
                    setUserStore(uid, token, data)
                    setUser(uid)
                    console.log("Set initial User Data")
                    const unsub = onSnapshot(doc(db, "Users", uid), (doc) => {
                        console.log("received snapshot")
                        setUserStore(uid, token, doc.data())
                    }, (error) => {
                        console.error(error)
                    })
                    setUnsubUserDoc(() => unsub)


                } else {
                    setUser(null)
                    setUserStore(null, null, null)
                    clearDataStore()
                    console.log('Cleared User Store')
                    unsubUserDoc()
                }
            } catch (error) {
                console.error(error)
            }
            const temp = loading
            setLoading(false)
                router.replace('/')
        });

        return unsubscribe;
    }, []);

    

    return (
        <AuthContext.Provider
            value={{
                userId: user,
                loading,
            }}>
            {children}
        </AuthContext.Provider>
    );
};