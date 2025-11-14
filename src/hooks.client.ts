import type { HandleClientError } from "@sveltejs/kit";

export const handleError: HandleClientError = async ({ error, event }
) => {
    const errorId = crypto.randomUUID();
    console.log("handleError");
    
    return {
        message: 'Lỗi hệ thống client, vui lòng thử lại sau.',
        errorId: errorId,
        path: event.url.pathname
    }
}
