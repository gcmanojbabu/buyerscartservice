import axios from "axios";
import { getAuthToken, getUserId, getPhoneNumber, getUserName, getUserSessionId } from "./handleAuthToken";

const httpClient = axios.create({
    baseURL: process.env.REACT_APP_BASE_URL,
});
httpClient.defaults.timeout = 1000 * 60 * 5;

httpClient.interceptors.request.use((config) => {

    // if (isValidToken() && getSessionTime()) {
    config.headers.Authorization = `Bearer ${getAuthToken()}`;
    config.headers.userPhone = getPhoneNumber();
    config.headers.sessionId = getUserSessionId();
    config.headers.userName = getUserName();
    config.headers.userId = getUserId();
    // }

    console.log('Request to service', config);
    return config;
});

httpClient.interceptors.response.use(
    (response) => {
        console.log('Response from service:', response);
        return response;
    },
    (error) => {
        console.log('Error response to service', error);
        switch (error.response.status) {
            case 401:
            case 403:
                break;
            default:
                break;
        }
        return Promise.reject(error);
    }
);

export default httpClient;
