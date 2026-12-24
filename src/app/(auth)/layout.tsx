import Image from "next/image";

export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <main className="min-h-dvh w-full">
            <div className="mx-auto flex min-h-dvh w-full max-w-screen-2xl flex-col items-center justify-center gap-10 px-4 py-10 sm:px-6 md:flex-row md:gap-10 md:px-10 lg:gap-16 xl:gap-20">
                <aside className="hidden w-full max-w-md flex-col items-center gap-6 md:flex md:w-5/12 lg:w-1/3">
                    <Image
                        src="/images/general/logo.svg"
                        alt="Feacara"
                        width={180}
                        height={180}
                        loading="eager"
                        className="h-auto w-32 sm:w-36 lg:w-44"
                    />
                    <Image
                        src="/images/ilustration/login.svg"
                        alt="Login illustration"
                        width={1024}
                        height={1024}
                        loading="eager"
                        className="h-auto w-full max-w-xl"
                    />
                </aside>

                <section className="flex w-full items-center justify-center md:w-7/12 lg:w-1/3">{children}</section>
            </div>
        </main>
    );
}
