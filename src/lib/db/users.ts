import { db } from "./drizzle";
import { users } from "./schema";
import { eq } from "drizzle-orm";

export const getAllUser = async() =>  {
    const result = await db.select().from(users);
    return result;
}

export const findByEmail = async(email: string) => {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
}

export const findById = async(id: number) => {
    // const numericid = Number(id);
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
}

export const create = async({ email, password, name}: {email: string; password: string; name: string}) => {
    const result = await db.insert(users).values({ email, name, password}).returning();
    return result[0];
}

