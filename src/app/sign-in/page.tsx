import { HandCoins } from "lucide-react";
import Image from "next/image";
import loginImage from '@/assets/images/loginImage.svg';
import { SignInUI } from "./ui";
export default function SignIn() {
    return (
        <div className="w-full flex" >

            <div className="mt-6 w-2/5 flex justify-center " >
                <div className="flex w-full flex-col items-center text-base-950 gap-3">
                        <HandCoins color="#5e3bee" size={107} strokeWidth={1}  />
                    <div className="flex flex-col items-center ">
                        <p className="font-bold text-8xl font-detach text-base-950">Welcome</p>
                        <p className=" text-sm ">Sign-in and enjoy our platform</p>
                    </div>

                    <SignInUI />
                </div>
            </div>

           <div  className="mt-6 w-2/5 flex justify-center ">
            <Image
                src={loginImage}
                alt="three womans talking to each other"
                priority 
                />
           </div>
        </div>
    )
}