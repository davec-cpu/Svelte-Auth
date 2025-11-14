import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { loginUser } from "$lib/services/authServices";

export const POST: RequestHandler = async({request, cookies}) => {
    try{
        const {email, password} = await request.json();
        const {user, token} = await loginUser(email, password);

        cookies.set('jwt', token, {
            httpOnly: true,
            path: '/',
            sameSite: 'strict',
            secure: false,
            maxAge: 60*60
        });

        return json({message: "Logged in successful", data: user});

    }catch(error: any)
    {
        console.log("Login error: ", error);
        if(error.status)
        {
            return json({message: error.message}, {status: error.status})
        }
        return json({message: "Internal server error"}, {status: 500})
    }
}