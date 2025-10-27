import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL } from "../utils/constant/constant";

export const isNetworkConnected = async () => {
    const state = await NetInfo.fetch();
    return state.isConnected;
};

export const defaultAxios = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": 'application/json' },
});

defaultAxios.interceptors.request.use(
    async (config) => {

        const access_token = await AsyncStorage.getItem('auth');

        if (access_token) {
            config.headers.Authorization = `Bearer ${access_token}`;
        }

        const isConnected = await isNetworkConnected();
        if (!isConnected) {
            Alert.alert('Network Error', 'No Internet Connection', [{ text: 'OK', style: 'cancel' }]);
            throw new axios.Cancel('No internet connection'); // Cancel the request
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
