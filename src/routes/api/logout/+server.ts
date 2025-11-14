import { json, type RequestEvent } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
 
export const POST: RequestHandler = async ({cookies}: RequestEvent) => {
    cookies.delete('jwt', {path: '/'})
    return json({success: true});
}