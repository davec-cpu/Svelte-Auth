import type { Actions } from "@sveltejs/kit";
export const actions: Actions = {
    default: async (event) => {
        const formData = await event.request.formData();
        const name = formData.get("name");

        console.log("Name from form:", name);

        return {
            success: true,
            msg: "Form submitted successfully"
        }
    }
} satisfies Actions;
