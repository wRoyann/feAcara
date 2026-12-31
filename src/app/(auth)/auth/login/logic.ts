"use client";

import * as Yup from "yup";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ILogin } from "@/type/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { signIn } from "next-auth/react";

const loginSchema = Yup.object().shape({
    indetifier: Yup.string().required(),
    password: Yup.string()
        .min(8, "Password must be at least 8 character")
        .test("at-least-one-uppercase-letter", "Contains as least one uppercase leter", (value) => {
            if (!value) return false;
            const regex = /^(?=.*[A-Z])/;
            return regex.test(value);
        })
        .test("at-least-one-number", "Contains as least one uppercase leter", (value) => {
            if (!value) return false;
            const regex = /^(?=.*\d)/;
            return regex.test(value);
        })
        .required(),
});

export function useLogin() {
    const router = useRouter();
    const [isPasswordVisible, setIsPasswordVisible] = useState({
        password: false,
    });
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/";

    const handleVisiblePassword = useCallback((key: "password") => {
        setIsPasswordVisible((current) => ({
            ...current,
            [key]: !current[key],
        }));
    }, []);

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        setError,
    } = useForm({
        resolver: yupResolver(loginSchema),
    });

    async function loginService(payload: ILogin) {
        const result = await signIn("credentials", {
            ...payload,
            redirect: false,
            callbackUrl,
        });
        if (result?.error) {
            if (result.status === 401) {
                throw new Error("Email or username not match with your password");
            }
            throw new Error(result.error);
        }
    }

    const { mutate: mutateLogin, isPending: pendingLogin } = useMutation({
        mutationFn: loginService,
        onError(error) {
            const message = axios.isAxiosError(error)
                ? (error.response?.data?.message ?? error.message)
                : error.message;
            setError("root", {
                message,
            });
        },
        onSuccess() {
            router.push(callbackUrl);
            reset();
        },
    });

    const handleLogin = (data: ILogin) => mutateLogin(data);

    return { isPasswordVisible, handleVisiblePassword, control, handleLogin, handleSubmit, pendingLogin, errors };
}
