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

export type { IRegister, IActivation, IPropsType };
