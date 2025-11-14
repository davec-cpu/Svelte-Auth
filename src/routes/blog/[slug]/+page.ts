import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ params }) => {
    if(params.slug === "hello"){
        const demoObj = {
            title: "Hello World",
            content: "This is a demo blog post with the slug 'hello'."
        }
        return demoObj;
    }

    error(404, "Blog post not found");
}