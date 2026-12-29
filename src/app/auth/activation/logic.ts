import authService from "@/services/auth";

export default async function useActivation(context: { query: { code: string } }) {
    try {
        const result = await authService.activation({ code: context.query.code });

        if (result.data.data) {
            return {
                props: {
                    status: "success",
                },
            };
        } else {
            return {
                props: {
                    status: "failed",
                },
            };
        }
    } catch (error) {
        return {
            props: {
                status: "failed",
            },
        };
    }
}
