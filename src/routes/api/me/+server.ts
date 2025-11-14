import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import jwt from 'jsonwebtoken';
import { env } from "$env/dynamic/private";
import { db } from "$lib/db/drizzle";
import { users } from "$lib/db/schema";
import { eq } from "drizzle-orm";
import { findById } from "$lib/db/users";

export const GET:RequestHandler = async({cookies}) => {
    const token = cookies.get('jwt');
    if(!token) return json({message: "Unauthorized"}, {status: 401});

    try{
        const payload = jwt.verify(token, env.JWT_SECRET) as {id: number};
        const user = await findById(payload.id);
        
        if(!user) return json({message: 'User not found'}, {status: 401});
        return json({ id: user.id, email: user.email, name: user.name});
    }catch(error)
    {
        console.log(error);
        return json({message: "Invalid token"}, {status: 500});
    }
}