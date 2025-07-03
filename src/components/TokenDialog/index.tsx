"use client"

import { useEffect, useImperativeHandle, useState } from "react";
import { Button } from "../ui/button";
import { DialogHeader, DialogFooter, Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import Image from "next/image";
import tokenVerificationImage from '@/assets/images/tokenVerification.svg';
import { zodResolver } from "@hookform/resolvers/zod";
import { firstStepSchema, secondStepSchema, thirdStepSchema } from "./dialogSchema";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from 'framer-motion';
import { changePassword, forgotPassword, tokenValidate } from "@/services/auth-controller/auth-controller";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "../ui/input-otp";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Skeleton } from "../ui/skeleton";
import { getError } from "@/lib/notifications/utils";
import { SignupRequestDTO } from "@/model";
import { useTokenDialog } from "./hooks/useTokenDialog";
import { ITokenDialogProps } from "@/models/components/tokenDialog";
import Cookie from 'js-cookie';
import { setServerCookie } from "@/lib/server/authToken";
import { useToast } from "@/hooks/use-toast";

export const TokenDialog = ({ initialStep = 'secondStep', isChangePasswordModal = true, userCreationBody, children, ref, disabled = false }:ITokenDialogProps) => {
    
    const { showErrorToast, showSuccessToast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState<'firstStep' | 'secondStep' | 'thirdStep'>(initialStep);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { executeRecaptcha } = useGoogleReCaptcha();

    const { setValue, getValues, register, formState: { errors , isValid:isEmailValid}, trigger, reset } = useForm({
        resolver:zodResolver(firstStepSchema),
    })

    const { setValue:setOtpValue, getValues:getOtpValue, formState: { isValid:isOtpValid }, register:registerOtp, trigger:triggerOtp, reset:resetOtp } = useForm({
        resolver:zodResolver(secondStepSchema),
    })

    const { setValue:setPasswordsValue, getValues:getPasswordsValue, formState: { isValid:isPasswordsValid, errors:passwordErrors }, register:registerPasswords, trigger:triggerPasswords, reset:resetPasswords } = useForm({
        resolver:zodResolver(thirdStepSchema),
    })

    const { setRecaptchaToken, registerUserMutation } = useTokenDialog();

    const signUpUserWithToken = registerUserMutation?.mutateAsync;
    const isSuccess = registerUserMutation?.isSuccess;
    
    const dirtyField = {
        'firstStep':!isEmailValid,
        'secondStep':!isOtpValid,
        'thirdStep':!isPasswordsValid,
    }
    
    
    const { email } = getValues();

    const onModalEmailChange = (value:string) => {
        setValue('email',value);
        trigger('email');
    }

    useEffect(() => {
        if(executeRecaptcha && typeof setRecaptchaToken === 'function') getRecaptchaToken();
    },[executeRecaptcha, typeof setRecaptchaToken])


    const getRecaptchaToken = async () => {
        let token;
        if(executeRecaptcha) {
            try {
                const captchaToken = await executeRecaptcha()
                token = captchaToken;
                setRecaptchaToken(token);
            }catch(err){
                console.error(err)
            }
            return token;
        }
    } 
    
    const handleEmailSubmit = async () => {
        try {
            setIsLoading(true);
            const token = await getRecaptchaToken()
            await forgotPassword({ email }, { headers: { 'X-Recaptcha-Token':token  } });
            setStep('secondStep');
        }catch(err:any) {
            setIsLoading(false);
            showErrorToast({ errorDescription: getError(err) })
        } finally {
            setIsLoading(false);
        }
    }

    const setCreatedUserAuthToken = async (token:string) => {
        await setServerCookie('authToken',token,{ expires: new Date(Date.now() + 60 * 60 * 24) } )
        Cookie.set('authToken',token, { expires: 1 })
    }
    const handleTokenSubmit = async () => {
        try {
            setIsLoading(true);

            if (executeRecaptcha) {
                const recaptchaToken = await getRecaptchaToken()
                const otpToken = getOtpValue('otpToken')
                
                if(isChangePasswordModal) { 
                    await tokenValidate({ token:otpToken }, { headers: { 'X-Recaptcha-Token':recaptchaToken } }); 
                    return setStep('thirdStep');
                }
                const { data } =  await signUpUserWithToken({ data: { ...userCreationBody, token:otpToken } as SignupRequestDTO })

                if (data.token) setCreatedUserAuthToken(data.token);
                
                if(isSuccess) {
                    showSuccessToast({ successMessage: 'Conta criada com sucesso!', successDescription: 'Agora precisamos que responda algumas perguntas' });
                }
                handleClose();
            }

        } catch(err:any) {
            setIsLoading(false);
            showErrorToast({ errorDescription: getError(err) })
        } finally {
            setIsLoading(false);
        }
    }

    const handlePasswordsSubmit = async () => {
        if (executeRecaptcha) {
            try {
                setIsLoading(true);
                const token = await getRecaptchaToken()
                await changePassword({ email:getValues('email'), password:getPasswordsValue('repeatPassword'), token:getOtpValue('otpToken') }, { headers: { 'X-Recaptcha-Token':token  } });
                handleClose();
                showSuccessToast({ successMessage: 'Senha alterada com sucesso!', successDescription: 'Faça seu login e teste a nova senha' });
            }catch(err:any) {
                setIsLoading(false);
                showErrorToast({ errorDescription: getError(err) })
            } finally {
                setIsLoading(false);
            }
        }
    }
    
    const handleStepSubmit = () => {
        switch(step) {
            case 'firstStep': 
                handleEmailSubmit();
                break;
            case 'secondStep':
                handleTokenSubmit();
                break;
            case 'thirdStep':
                handlePasswordsSubmit()
                break;
        }
    }

    const handleClose = () => {
        setStep(initialStep);
        reset();
        resetOtp();
        resetPasswords();
        setIsOpen(false); 
    };

    const onOTPInputChange = (newValue:string) => {
        setOtpValue('otpToken',newValue);
        triggerOtp('otpToken')
    }

    const handlePasswordInputChange = (password:string) => {
        setPasswordsValue('password',password)
        triggerPasswords('password')
    }

    const handleConfirmPasswordChange = (confirmPassword:string) => {
        setPasswordsValue('repeatPassword',confirmPassword)
        triggerPasswords('repeatPassword')
    }

    
    const handleOpenChange = (open:boolean) => {
        if (!disabled) {
            setIsOpen(open);
        }
    }
    
    useImperativeHandle(ref, () => {
        return {
            handleClose,
        };
      }, []);

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild >
                <div>
                    {children}
                </div>
            </DialogTrigger>
            <DialogContent onEscapeKeyDown={handleClose} onPointerDownOutside={handleClose} onAbort={handleClose} >
                <DialogHeader>
                    <motion.div
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: "144px", opacity: 1 }} 
                        transition={{ duration: 0.5, ease: "easeOut" }} 
                        className="flex justify-center"
                    >
                        <Image
                            src={tokenVerificationImage}
                            className="object-cover relative bottom-20 w-[233px] h-[233px]"
                            alt="three womans talking to each other"
                            priority
                        />
                    </motion.div>
                    <DialogTitle className="text-2xl text-center text-base-700" >
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }} 
                            transition={{ duration: 0.5, ease: "easeOut" }} 
                        >
                            Verifique seu e-mail
                        </motion.p>
                    </DialogTitle>
                    <DialogDescription className="text-xs text-center">
                        Quase lá! Antes de prosseguir precisamos que você confirme seu e-mail
                    </DialogDescription>
                </DialogHeader>
                    
                <div className="mt-3 flex flex-col items-center">
                    <AnimatePresence mode='wait' >
                        {(() => {
                            if (isLoading) {
                                return <Skeleton className="h-10 w-[80%]" />;
                            }

                            if (step === 'firstStep') {
                                return (
                                    <motion.div
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }} 
                                        className="w-[80%]"
                                    >
                                        <Input value={email} label='E-mail' errorMessage={errors.email?.message ?? ''} placeholder="E-mail" onChange={(e) => onModalEmailChange(e.target.value)} {...register} />
                                    </motion.div>
                                );
                            }

                            if (step === 'secondStep') {
                                return (
                                    <motion.div
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }} 
                                    >
                                        <InputOTP {...registerOtp} maxLength={6} onChange={(newValue) =>  onOTPInputChange(newValue)} > 
                                            <InputOTPGroup>
                                                <InputOTPSlot index={0} />
                                                <InputOTPSlot index={1} />
                                                <InputOTPSlot index={2} />
                                            </InputOTPGroup>
                                            <InputOTPSeparator />
                                            <InputOTPGroup>
                                                <InputOTPSlot index={3} />
                                                <InputOTPSlot index={4} />
                                                <InputOTPSlot index={5} />
                                            </InputOTPGroup>
                                        </InputOTP>
                                    </motion.div>
                                );
                            }

                            if (step === 'thirdStep') {
                                return (
                                    <motion.div
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }} 
                                        className="w-[80%]"
                                    >
                                        <Input 
                                        errorMessage={passwordErrors.password?.message ?? ''}
                                        value={getPasswordsValue('password')}
                                        type="password" 
                                        label='Senha'
                                        {...registerPasswords('password')} 
                                        placeholder="Senha" 
                                        onChange={(e) => 
                                           handlePasswordInputChange(e.target.value)
                                        }
                                        />
                                        <Input 
                                        errorMessage={passwordErrors.repeatPassword?.message ?? ''}
                                        value={getPasswordsValue('repeatPassword')}
                                        type="password"
                                        label='Repita sua Senha'
                                        {...registerPasswords('repeatPassword')} 
                                        placeholder="Repetir Senha"
                                        onChange={(e) => handleConfirmPasswordChange(e.target.value)} 
                                        />
                                    </motion.div>
                                );
                            }

                            return null;
                        })()}
                    </AnimatePresence>
                </div>
                
                <DialogFooter>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="mt-6 flex justify-center w-full"
                    >
                        <Button onClick={handleStepSubmit} disabled={dirtyField[step]} type='submit' className="h-12 w-33">Enviar</Button>
                    </motion.div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
