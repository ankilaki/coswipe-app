import { useUserStore } from '@/store/store';
import axios from 'axios'

const API_URL = 'https://us-central1-coswipe-af54f.cloudfunctions.net/api/v1';

export async function getUserData(userId: string, token: string) {

    try {
        const response = await axios.get(API_URL + `/users/${userId}`, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        return response.data
    } catch (error) {
        throw error
    }

}

export async function createGroup(name: string, limit: number, monthly: boolean, onlyAdminCharges: boolean, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/`, {
            name,
            monthly, 
            limit, 
            onlyAdminCharges
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function getGroupData(groupId: string, token: string) {
    try {
        const response = await axios.get(API_URL + `/groups/${groupId}`, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        return response.data
    } catch (error) {
        throw error
    }
}

export async function getItemData(itemId: string, token: string) {
    try {
        const response = await axios.get(API_URL + `/items/${itemId}`, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        return response.data
    } catch (error) {
        throw error
    }
}

export async function joinGroup(groupId: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/${groupId}/join`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

type linkTokenTypes = "bank" | "card";
export async function getLinkToken(token: string, type: linkTokenTypes, accessToken?: string) {

    try {
        const response = await axios.get(API_URL + '/plaid/link-token', {
            headers: {
                Authorization: 'Bearer ' + token
            },
            params: {
                type,
                accessToken
            }
        })
        return response.data
    } catch (error) {
        console.error(error)
        throw error
    }

}

export async function exchangeToken(publicToken: string, type: linkTokenTypes, token: string, metadata?: any) {
    try {
        const response = await axios.post(API_URL + "/plaid/exchange-token", {
            publicToken: publicToken,
            type: type,
            metadata: metadata
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },

        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function initializeCard(itemId: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/items/${itemId}/initialize-card`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function createSplit(groupId: string, transactionId: string, cardId: string, config: Array<any>, token: string) {
    try {
        const response = await axios.post(API_URL + "/splits", {
            groupId,
            transactionId,
            cardId, 
            type: 'card',
            config
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function createCashSplit(groupId: string, amount: number, title: string, config: Array<any>, token: string) {
    try {
        const response = await axios.post(API_URL + "/splits", {
            groupId,
            amount, 
            title,
            config,
            type: 'cash'
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function searchUser(term: string, token: string) {
    try {
        const response = await axios.get(API_URL + "/users/", {
            headers: {
                Authorization: 'Bearer ' + token
            },
            params: {
                term: term
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function sendInvite(invited: Array<string>, groupId: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/${groupId}/invite`, {
            invited
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function cancelInvite(groupId: string, invited: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/${groupId}/cancelInvite`, {
            invited
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function addAdmin(groupId: string, newAdminId: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/${groupId}/add-admin`, {
            userId: newAdminId
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}


export async function deactivateGroup(groupId: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/${groupId}/deactivate`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function leaveGroup(groupId: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/groups/${groupId}/leave`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function acceptTerms(token: string) {
    try {
        const response = await axios.post(API_URL + `/auth/accept-terms`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function acceptAuthorization(token: string) {
    try {
        const response = await axios.post(API_URL + `/auth/authorize`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function setPushToken(pushToken: string, token: string) {
    try {
        const response = await axios.post(API_URL + `/auth/set-push-token`, {
            pushToken
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}



export async function transfer(token: string) {
    try {
        const response = await axios.post(API_URL + `/transfer`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function refreshCard(cardId: string, token: string) {
    try {
        await axios.post(API_URL + `/items/${cardId}/refresh`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function undoSplit(splitId: string, token: string) {
    try {
        await axios.post(API_URL + `/splits/${splitId}/undo`, {
        }, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function getSplit(splitId: string, token: string) {
    try {
        const response = await axios.get(API_URL + `/splits/${splitId}`, {
            headers: {
                Authorization: 'Bearer ' + token
            },
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}