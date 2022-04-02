import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from "./localStorage";

export const getAuthToken = () => {
    try {
        return getLocalStorageItem("authUserToken");
    } catch (error) {
        return undefined;
    }
};

export const setAuthToken = (token) => {
    setLocalStorageItem("authUserToken", token);
};

export const getEmail = () => {
    return getAuthToken() && getAuthToken().email ? getAuthToken().email : null;
};

export const getClientId = () => {
    return getAuthToken() && getAuthToken().clientId ? getAuthToken().clientId : null;
};

export const getSessionTime = () => {
    return getAuthToken() && getAuthToken().exp;
};

export const getUserName = () => {
    return getAuthToken() && getAuthToken().name ? getAuthToken().name : null;
};


export const logout = () => {
    removeLocalStorageItem('authUserToken')
};


export const isValidToken = () => {
    return (
        getAuthToken() &&
        getUserName() &&
        getEmail() &&
        getClientId() &&
        getSessionTime()
    );
};

export const isTokenExpired = () => {
    if (getAuthToken() && Date.now() <= getSessionTime() * 1000) {
        return true;
    }
    return false;
};

