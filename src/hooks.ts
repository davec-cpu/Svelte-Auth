import type { Reroute } from "@sveltejs/kit";

export const reroute: Reroute = ({url}) => {
    //Giả định người dùng chưa đăng nhập
    const isLoggedIn = false;
    console.log("Validation loging in");
    
    if(url.pathname.includes('re-route'))
    {
        if(!isLoggedIn)
        {
            return 'hooks/re-route/main';
        }
    }
}