import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
    const serverMessage = "This message is from the server.";
    return { serverMessage };
}