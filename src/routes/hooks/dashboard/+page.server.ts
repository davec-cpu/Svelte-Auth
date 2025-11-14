import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({locals}) => {
    console.log("Dâta");
    console.log(locals.user);
    throw new Error('cscscds');
    return {
        user: locals.user
    };
}