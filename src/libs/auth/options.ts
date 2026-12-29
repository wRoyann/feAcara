import { environment } from "@/config/env";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { JWTExtended, SessionsExtended, UserExtended } from "@/type/auth";
import authService from "@/services/auth";

export const authOptions: NextAuthOptions = {
    session: {
        strategy: "jwt",
        maxAge: 60 * 60 * 24,
    },
    secret: environment.AUTH_SCREET,
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "credentials",
            credentials: {
                indetifier: { label: "identifier", type: "text" },
                password: { label: "password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.indetifier || !credentials?.password) {
                    throw new Error("Email/username dan password wajib diisi");
                }
                try {
                    const result = await authService.login({
                        indetifier: credentials.indetifier,
                        password: credentials.password,
                    });

                    const accessToken = result.data.data;

                    if (!accessToken) {
                        throw new Error("Token tidak ditemukan");
                    }

                    const me = await authService.getProfileWithToken(accessToken);
                    const user = me.data.data;

                    if (accessToken && result.status === 200 && user._id && me.status === 200) {
                        user.accessToken = accessToken;
                        return user;
                    } else {
                        return null;
                    }
                } catch (error) {
                    throw new Error("Kredensial tidak valid");
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }: { token: JWTExtended; user: UserExtended | null }) {
            if (user) {
                token.user = user;
            }
            return token;
        },
        async session({ session, token }: { session: SessionsExtended; token: JWTExtended }) {
            session.user = token.user;
            session.accessToken = token.user?.accessToken;
            return session;
        },
    },
};
