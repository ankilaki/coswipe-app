import { useUserStore } from '@/store/store';
import axios from 'axios'

const API_URL = 'https://us-central1-coswipe-af54f.cloudfunctions.net/api/v1';

export async function getUserData(userId:string, token:string) {

    try {
        const response = await axios.get(API_URL + `/users/${userId}`, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        return response.data.data
    } catch (error) {
        throw error
    }

}

export async function getLinkToken(token:string) {

    try {
         const response = await axios.get(API_URL + '/plaid/link-token', {
            headers: {
                Authorization: 'Bearer ' + token
            }
         })
         return response.data
    } catch (error) {
        console.error(error)
        throw error
    }
    
}