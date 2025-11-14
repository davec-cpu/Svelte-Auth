import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { registerUser } from "$lib/services/userServices";

export const POST: RequestHandler = async({request}) => {

    try{
        const {email, password, name} = await request.json();        
        const registeredUser = await registerUser(email, password, name);

        return json({message: 'Register', data: registeredUser});
    }catch (error:any)
    {
        console.log("Register error:", error);
        if(error.status){
            return json({message: error.message}, {status: error.status});
        }
        return json({message: "Internal server error"}, { status: 500});
    }
}