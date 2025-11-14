import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = ({params}) => {
    console.log(JSON.stringify(params));
}