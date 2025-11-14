import { findByEmail } from "$lib/db/users"
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv  from 'dotenv';
import { env } from '$env/dynamic/private';

// dotenv.config();

const invalidCredentials = () => {throw {status: 401, message: "Invalid credentials"}}; 
export const loginUser = async(email:string, password:string) => {
    //Lấy user
    const user = await findByEmail(email);
    if(!user) invalidCredentials();

    //So sánh password
    const valid = await bcrypt.compare(password, user.password);
    if(!valid) invalidCredentials();

    const token = jwt.sign({id: user.id, email: user.email}, env.JWT_SECRET, {
        expiresIn: '1h'
    });

    return {user, token}
}