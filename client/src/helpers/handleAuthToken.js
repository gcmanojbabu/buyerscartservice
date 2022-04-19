import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from "./localStorage";
import { isExpired, decodeToken } from "react-jwt";

export const getAuthToken = () => {
    try {
        return getLocalStorageItem("authUserToken");
    } catch (error) {
        return undefined;
    }
};

export const getToken = () => {
    try {
        return decodeToken(getLocalStorageItem('authUserToken'));
    } catch (error) {
        return undefined;
    }
};


export const setAuthToken = (token) => {
    setLocalStorageItem("authUserToken", token);
};

export const getPhoneNumber = () => {
    return getAuthToken() && getToken().userData.phoneNumber ? getToken().userData.phoneNumber : null;
};

export const getUserId = () => {
    return getAuthToken() && getToken().userData.userId ? getToken().userData.userId : null;
};

export const getUserType = () => {
    return getAuthToken() && getToken().userData.userType ? getToken().userData.userType : null;
};

export const getSessionTime = () => {
    return getAuthToken() && getToken().exp;
};

export const getSessionId = () => {
    return getAuthToken() && getToken().exp;
};

export const getUserSessionId = () => {
    return getAuthToken() && getToken().sessionData.sessionDetailsId ? getToken().sessionData.sessionDetailsId : null;
};

export const getUserName = () => {
    return getAuthToken() && getToken().userData.name ? getToken().userData.name : null;
};

export const logout = () => {
    removeLocalStorageItem('authUserToken')
};

export const isValidToken = () => {
    return (
        getAuthToken() &&
        getUserName() &&
        getPhoneNumber() &&
        getUserId() &&
        getSessionTime()
    );
};

export const isTokenExpired = () => {
    console.log('getAuthToken()', getAuthToken())
    console.log('Date.now() <= getSessionTime() * 1000', Date.now() <= getSessionTime() * 1000)
    console.log('getSessionTime()', getSessionTime())
    if (getAuthToken() && Date.now() <= getSessionTime() * 1000) {
        return true;
    }
    return false;
};
