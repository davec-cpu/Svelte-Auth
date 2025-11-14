import { create, findByEmail } from '$lib/db/users';
import bcrypt from 'bcrypt';

export const registerUser = async(email: string, name:string, password:string) => {
    const existed = await findByEmail(email);

    if(existed){
        throw {status: 409, message: "User already exists"};
    }

    const hashedPassword= await bcrypt.hash(password, 10);
    const newUser = await create({email, password: hashedPassword, name});

    return newUser;

}