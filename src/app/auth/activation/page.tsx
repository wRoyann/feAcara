import type { Metadata } from "next";
import Activation from "./activation";
import { IPropsType } from "@/type/auth";
import authService from "@/services/auth";

export const instant = false;

export const metadata: Metadata = {
    title: "activation",
    description: "Akun berhasil didaftarkan",
};

interface activationPageProps {
    searchParams: Promise<{ code?: string }>;
}

export default async function ActivationPage({ searchParams }: activationPageProps) {
    const { code } = await searchParams;
    console.log(code);
    let status: IPropsType["status"] = "failed";

    if (code) {
        try {
            const result = await authService.activation({ code });
            if (result.data?.data) {
                status = "success";
            }
        } catch (error) {
            status = "failed";
        }
    }

    return <Activation status={status} />;
}
