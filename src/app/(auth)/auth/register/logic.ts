"use client";

import * as Yup from "yup";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { IRegister } from "@/type/auth";
import authService from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import axios from "axios";

const registerSchema = Yup.object().shape({
    fullName: Yup.string().required(),
    userName: Yup.string().required(),
    email: Yup.string().email().required(),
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
    confirmPassword: Yup.string()
        .required()
        .oneOf([Yup.ref("password"), ""], "Passwords must match"),
});

export function useRegister() {
    const router = useRouter();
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

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        setError,
    } = useForm({
        resolver: yupResolver(registerSchema),
    });

    async function registerService(payload: IRegister) {
        const result = await authService.register(payload);
        return result;
    }

    const { mutate: mutateRegister, isPending: pendingRegister } = useMutation({
        mutationFn: registerService,
        onError(error) {
            const message = axios.isAxiosError(error)
                ? (error.response?.data?.message ?? error.message)
                : error.message;
            setError("root", {
                message,
            });
        },
        onSuccess() {
            router.push("/auth/success");
            reset();
        },
    });

    const handleRegister = (data: IRegister) => mutateRegister(data);

    return { isPasswordVisible, handleVisiblePassword, control, handleRegister, handleSubmit, pendingRegister, errors };
}
