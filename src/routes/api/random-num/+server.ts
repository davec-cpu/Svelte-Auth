import { error } from "@sveltejs/kit";
import type { RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = ({ url }: {url: URL}) => {
    const min = Number(url.searchParams.get("min")) || 0;
    const max = Number(url.searchParams.get("max")) || 100;

    if(isNaN(min) || isNaN(max) || min >= max) {
        throw error(400, "Invalid 'min' or 'max' query parameters.");
    }

    const random = min +  Math.random() * (max - min);
    console.log(random);
    
    return new Response(JSON.stringify({ random }));
}

export const fallback: RequestHandler = () => {
    return new Response(
        JSON.stringify(
            { message: "Method Not Allowedvsvdd"}),
            { status: 405, headers: { "Content-Type": "application/json" } }
        );
}