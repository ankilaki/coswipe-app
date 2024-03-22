import { useUserStore } from '@/store/store';
import { getUserData } from '@/util/apiFunctions';
import { User, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import React from 'react';


const { auth, db } = require('@/firebaseConfig.native')

export const AuthContext = React.createContext<{
    signIn: (email: string, password: string) => void;
    signOut: () => void;
    signUp: (email: string, password: string) => void;
    userId?: string | null;
    loading: boolean;
}>({
    signIn: (email: string, password: string) => null,
    signOut: () => null,
    signUp: (email: string, password: string) => null,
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
                    setLoading(false)

                } else {
                    setUser(null)
                    setUserStore(null, null, null)
                    console.log('Cleared User Store')
                    unsubUserDoc()
                }
            } catch (error) {
                console.error(error)
            }
        });

        return unsubscribe;
    }, []);

    const signIn = async (email: string, password: string) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error) {
            console.error(error);
        }
    };

    const signUp = async (email: string, password: string) => {
        try {
            await createUserWithEmailAndPassword(auth, email, password);
        } catch (error) {
            console.error(error);
        }
    };

    const logOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                userId: user,
                loading,
                signIn,
                signOut: logOut,
                signUp,
            }}>
            {children}
        </AuthContext.Provider>
    );
};