/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Form, FormDescription } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { signInValidator } from "../validators/validators"
import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"
import { useCreateUser } from "@/generated"
import { PuffLoader } from 'react-spinners'
import { useToast } from "@/hooks/use-toast"
import { getError } from "@/lib/notifications/utils"
import { useRouter } from "next/navigation"

export const SignInUI = () => {
    const router = useRouter();
    const form = useForm({
        resolver:zodResolver(signInValidator),
        mode:'all'
    })
    const { showErrorToast, showSuccessToast } = useToast()

    const { mutateAsync:createUser, isPending } = useCreateUser();
    
    const { control } = form;

    
    const handleSubmit = async (formData:{ name: string; email: string; password: string; confirmPassword: string; }) => {
        try {
            const { name ,email, password } = formData;
            const { data } = await createUser({ data: { name, email, password } })
            router.push('/sign-in')
            showSuccessToast({ successMessage:`Registration concluded, welcome ${data.name}`, successDescription:'Now you can sign-in enjoy our platform 😊' })
        }catch(err:any) {
            showErrorToast({ errorDescription:getError(err) })
        }
    }
    
    return (
        <Form {...form} >
            <form onSubmit={form.handleSubmit(handleSubmit)} className="w-3/5 mt-10">
              
            <div>
                <Controller
                    name="name"
                    control={control}
                    render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                        <Input 
                        label="Name"
                        name={name}
                        value={value as string}
                        onChange={onChange}
                        errorMessage={error?.message ?? ''}
                        onBlur={onBlur}
                        placeholder="Name"

                        />
                    )}
                    />
                <FormDescription>
                    Enter your full name
                </FormDescription>
            </div>
              
            <div className="mt-7">
            <Controller
                name="email"
                control={control}
                render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                    <Input 
                    label="Email"
                    name={name}
                    value={value as string}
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
                        value={value as string}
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

                <div className="mt-7">
                    <Controller
                        name="confirmPassword"
                        control={control}
                        render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                            <Input 
                            label="Confirm Password"
                            type="password"
                            name={name}
                            value={value as string}
                            onChange={onChange}
                            errorMessage={error?.message ?? ''}
                            onBlur={onBlur}
                            placeholder="Repeat your password"
                        
                            />
                        )}
                        />
                    <FormDescription>
                        Confirm your password
                    </FormDescription>
                </div>

                <Button size="lg" disabled={isPending} type="submit" className="w-full mt-12 h-12" >
                    {isPending ? <PuffLoader size={32} color="#c4c8ff"  />  : <p className="flex gap-1 items-center font-bold text-base" >Sign in <LogIn /></p>}
                </Button>

                <p className="flex justify-center items-center text-center w-full mt-6" >
                    Already have an account?
                    <Button type="button" variant="link" ><p className="text-primary font-bold text-base" >Sign-in here</p></Button>
                </p>
                
            </form>
        </Form>
    )
}