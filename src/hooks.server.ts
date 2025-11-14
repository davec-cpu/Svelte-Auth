import { JWT_SECRET } from "$env/static/private";
import { db } from "$lib/db/drizzle";
import { redirect, type Handle, type HandleServerError, type ServerInit } from "@sveltejs/kit";
import jwt from 'jsonwebtoken';
import { env } from '$env/dynamic/private';

export const handleError: HandleServerError = async ({ error, event, status, message }
) => {
    const errorId = crypto.randomUUID();
    return {
        message: 'Lỗi hệ thống server, vui lòng thử lại sau.',
        errorId: errorId,
        path: event.url.pathname
    }
}

export const init: ServerInit = async () => {
    //Thực hiện khởi tạo kết nối tới db
    console.log("Initiate DB Connection");
    
}
//bảo vệ route
export const handle: Handle = async({event, resolve}) => {
    
    const token = event.cookies.get('jwt');
    console.log("---TOKEN----");
    console.log(token);
    console.log(event.url.pathname);

    const publicPaths = ['/api/login', '/api/register' ];
    if(!publicPaths.includes(event.url.pathname)){

        if(!token){
            console.log("token not exist");
            throw redirect(302, '/login');
        } 
            
        try{
            jwt.verify(token, env.JWT_SECRET);
        }catch(error){
            console.log("something wentwrong");
            console.log(error);
            //throw redirect(302, '/login');
        }
    }


    return resolve(event);
}