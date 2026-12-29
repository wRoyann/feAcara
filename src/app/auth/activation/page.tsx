import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

interface IPropsType {
    status: "success" | " failed";
}

export const metadata: Metadata = {
    title: "activation ",
    description: "Akun berhasil didaftarkan",
};

export default function activationPage(props: IPropsType) {
    const { status } = props;
    return (
        <main className="flex min-h-svh items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
            <section className="w-full max-w-md px-2 text-center sm:px-6 md:px-8">
                <Link href="/" aria-label="Beranda Acara" className="mx-auto mb-6 flex w-fit items-center sm:mb-8">
                    <Image
                        src="/images/general/logo.svg"
                        alt="Logo Acara"
                        width={140}
                        height={48}
                        priority
                        className="h-auto w-32 sm:w-35"
                    />
                </Link>

                <Image
                    src={status === "success" ? "/images/ilustration/success.svg" : "/images/ilustration/pending.svg"}
                    alt="Create Account Succes"
                    width={240}
                    height={240}
                    className="mx-auto h-auto w-44 sm:w-52"
                    priority
                />

                <h1 className="mt-5 text-2xl font-bold text-[#242742] sm:mt-6 sm:text-3xl">
                    {status === "success" ? "Activation Success" : "Activation Failed"}
                </h1>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#70748A]">
                    {status === "success" ? "Thank you for register account in Acara" : "Confirmation code is invalid"}
                </p>

                <Link
                    href="/auth/login"
                    className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-[#5B5BEF] text-sm font-semibold text-white transition hover:bg-[#4C4CDA]"
                >
                    Back To Home
                </Link>
            </section>
        </main>
    );
}
