import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand'; 
import {createJSONStorage, persist} from 'zustand/middleware'

export const usePersistStore = create(
    persist(
        (set) => ({
            onboarded: false, 
            setOnboarded: (b: boolean) => set({onboarded: b})
        }), 
        {
            name: "persist-storage", 
            storage: createJSONStorage(() => AsyncStorage)
        }
    )
)

export const useAppUtilStore = create((set) => ({
    unsubscribeToData: () => {console.log("Tried to unsubscribe to data before subscribing to data")}, 
    setUnsubscribeToData: (f: Function) => set(() => ({unsubscribeToData: f})), 

}))

export const useSignUpStore = create((set) => ({
    firstName: '', 
    lastName: '', 
    email: '', 
    phone: '', 
    password: '',
    address: {},
    setFirstName: (s:string) => set(() => ({firstName: s})), 
    setLastName:  (s:string) => set(() => ({lastName: s})), 
    setEmail:  (s:string) => set(() => ({email: s})), 
    setPhone:  (s:string) => set(() => ({phone: s})), 
    setPassword:  (s:string) => set(() => ({password: s})), 
    setAddress: (o: any) => set(() => ({address: o})) 
}))

export const useCreateGroupStore = create((set) => ({
    name: "", 
    setName: (s: string) => set(() => ({name: s})), 
    monthly: false, 
    setMonthly: (b: boolean) => set(() => ({monthly: b})), 
    limit: 500, 
    setLimit: (n: number) => set(() => ({limit: n})), 
    onlyAdminCharges: true, 
    setOnlyAdminCharges: (b: boolean) => set(() => ({onlyAdminCharges: b}))
}))

export const useUserStore = create((set) => ({
    userData: null,
    token: null, 
    userId: null,
    
    setUser: (userId:string|null, token:string|null, userData:object|null) => set(() => ({
        userData, 
        token, 
        userId
    })), 
    setToken: (token: string) => set(() => ({
        token: token
    })),
    profilePic: null, 
    setProfilePic: (uri: string) => set(() => ({
        profilePic: uri
    })), 
    emailVerified: null,
    setEmailVerified: (b: boolean) => set(() => ({
        emailVerified: b
    })) 
}))

export const useDataStore = create((set) => ({
    groupData: null, 
    setGroupData: (data:Object|null) => set(() => ({
        groupData: data
    })),
    transactionData: null, 
    setTransactionData: (data:Object|null) => set(() => ({
        transactionData: data
    })),
    splitData: null, 
    setSplitData: (data:Object|null) => set(() => ({
        splitData: data
    })),
    cardData: null, 
    setCardData: (data:Object|null) => set(() => ({
        cardData: data
    })),
    clear: () => set(() => ({
        groupData: null, 
        splitData: null, 
        transactionData: null, 
        cardData: null
    }))

}))

export const useCreateStore = create((set) => ({
    type: null, 
    setType: (s: "card" | "cash") => set(() => ({
        type: s
    })),
    groupId: null, 
    setGroupId: (s: string) => set(() => ({
        groupId: s
    })),
    config: null, 
    setConfig: (s: Array<any>) => set(() => ({
        config: s
    })),
    amount: null, 
    setAmount: (s: number) => set(() => ({
        amount: s
    })),
    title: null, 
    setTitle: (s: string) => set(() => ({
        title: s
    })),
    transactionId: null, 
    setTransactionId: (s: string) => set(() => ({
        transactionId: s
    })),
    cardId: null, 
    setCardId: (s: string) => set(() => ({
        cardId: s
    })),
    clear: () => set(() => ({
        type: null, 
        groupId: null, 
        config: null, 
        amount: null, 
        title: null, 
        transactionId: null,
        cardId: null
    }))

}))
