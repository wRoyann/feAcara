import { useCallback, useState } from "react";

export function useRegister() {
    const [isPasswordVisible, setIsPasswordVisible] = useState({
        password: false,
        passwordConfirmation: false,
    });

    const handleVisiblePassword = useCallback((key: "password" | "passwordConfirmation") => {
        setIsPasswordVisible((current) => ({
            ...current,
            [key]: !current[key],
        }));
    }, []);

    return { isPasswordVisible, handleVisiblePassword };
}
