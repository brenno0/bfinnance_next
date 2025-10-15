/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Form, FormDescription } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { signInValidator } from "../validators/validators"
import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"
import { FormEvent } from "react"
import { useAuthUser } from "@/generated"
import { PuffLoader } from 'react-spinners'
import { useToast } from "@/hooks/use-toast"
import { getError } from "@/lib/notifications/utils"
import { useRouter } from "next/navigation"
import { setServerCookie } from "@/lib/server/authToken"
import Cookies from 'js-cookie';

export const SignInUI = () => {
    const form = useForm({
        resolver:zodResolver(signInValidator),
        mode:'all'
    })
    
    const { showErrorToast, showSuccessToast } = useToast()

    const { mutateAsync:authenticateUser, isPending } = useAuthUser();
    
    const { control, getValues, formState: { isValid } } = form;

    const handleSubmit = async (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        try {
            const { email, password } = getValues()
            const { data: { token } } = await authenticateUser({ data: { email, password } })
            await setServerCookie('authToken', token)
            Cookies.set('authToken', token, { expires: 1 })
            window.location.reload();
            showSuccessToast({ successMessage:'Authentication concluded', successDescription:'Now you can enjoy our platform 😊' })
        }catch(err:any) {
            showErrorToast({ errorDescription:getError(err) })
        }
    }

    const router = useRouter();
    
    return (
        <Form {...form} >
            <form onSubmit={handleSubmit} className="w-3/5 mt-20">
            
            <div>
                <Controller
                    name="email"
                    control={control}
                    render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                        <Input 
                        label="Email"
                        name={name}
                        value={value}
                        onChange={onChange}
                        errorMessage={error?.message ?? ''}
                        onBlur={onBlur}
                        placeholder="Email"

                        />
                    )}
                    />
                <FormDescription>
                    Enter your e-mail
                </FormDescription>
            </div>

                <div className="mt-7">
                    <Controller
                        name="password"
                        control={control}
                        render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                            <Input 
                            label="Password"
                            type="password"
                            name={name}
                            value={value}
                            onChange={onChange}
                            errorMessage={error?.message ?? ''}
                            onBlur={onBlur}
                            placeholder="Password"
                        
                            />
                        )}
                        />
                    <FormDescription>
                        Enter your password
                    </FormDescription>
                </div>

                <Button size="lg" disabled={isPending || !isValid} type="submit" className="w-full mt-12 h-12" >
                    {isPending ? <PuffLoader size={32} color="#c4c8ff"  />  : <p className="flex gap-1 items-center font-bold text-base" >Sign in <LogIn /></p>}
                </Button>

                
                <p className="flex justify-center items-center text-center w-full mt-6" >
                    Don’t have an account?
                    <Button variant="link" type="button" onClick={() => router.push('/sign-up')} ><p className="text-primary font-bold text-base" > Create here</p></Button>
                </p>
            </form>
        </Form>
    )
}