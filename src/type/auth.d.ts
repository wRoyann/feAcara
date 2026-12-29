import { Session, User } from "next-auth";
import { JWT } from "next-auth/jwt";

interface IRegister {
    fullName: string;
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface IActivation {
    code: string;
}

interface IPropsType {
    status: "success" | "failed";
}

interface UserExtended extends User {
    accessToken?: string;
    role?: string;
}

interface SessionsExtended extends Session {
    accessToken?: string;
}

interface JWTExtended extends JWT {
    user?: UserExtended;
}

interface ILogin {
    indetifier: string;
    password: string;
}

export type { IRegister, IActivation, IPropsType, ILogin, UserExtended, SessionsExtended, JWTExtended };
