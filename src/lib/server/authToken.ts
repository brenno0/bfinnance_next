"use server"

import { SerializeOptions } from "cookie";
import { cookies } from "next/headers";

//Hook made for server actions use
export const useServerAuthToken = async () => {
    return {
        setServerCookie
    }
}

//Everything bellow is for client side use

export const setServerCookie = async (name:string,cookie:string, options?:SerializeOptions) => {
    const cookieStore = await cookies();
    cookieStore.set(name,cookie,options);
}

export const getServerCookie = async (name:string) => {
    const cookieStore = await cookies();
    return cookieStore.get(name);
}

export const destroyServerCookie = async (name:string) => {
    const cookieStore = await cookies();
    cookieStore.delete(name);
}