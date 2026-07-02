import * as authApi from "../api/authApi";

export const login = async (data) => {

    const response = await authApi.login(data);

    return response.data;
};

export const register = async (data) => {

    const response = await authApi.register(data);

    return response.data;
};