import instance from "@/libs/axios/instance";
import { endPoint } from "./endpoint";
import { IActivation, IRegister } from "@/type/auth";

const authService = {
    register: (payload: IRegister) => {
        return instance.post(`${endPoint.AUTH}/register`, payload);
    },
    activation: (payload: IActivation) => {
        return instance.post(`${endPoint.AUTH}/activation`, payload);
    },
};

export default authService;
