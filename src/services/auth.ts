import instance from "@/libs/axios/instance";
import { endPoint } from "./endpoint";
import { IActivation, ILogin, IRegister } from "@/type/auth";

const authService = {
    register: (payload: IRegister) => {
        return instance.post(`${endPoint.AUTH}/register`, payload);
    },
    activation: (payload: IActivation) => {
        return instance.post(`${endPoint.AUTH}/activation`, payload);
    },
    login: (payload: ILogin) => {
        return instance.post(`${endPoint.AUTH}/login`, payload);
    },
    getProfileWithToken: (token: string) => {
        return instance.get(`${endPoint.AUTH}/me`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },
};

export default authService;
