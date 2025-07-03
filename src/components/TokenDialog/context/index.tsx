"use client"
import { IModalTokenContextProviderProps, IModalTokenContextValue } from "@/models/components/tokenDialog";
import { useRegisterUser } from "@/services/auth-controller/auth-controller";
import { createContext, useMemo, useState } from "react";

export const modalTokenContext = createContext<IModalTokenContextValue>({} as any);


export const ModalTokenContextProvider = ({ children }: IModalTokenContextProviderProps) => {
    const [recaptchaToken, setRecaptchaToken] = useState('');
    
    const registerUserMutation = useRegisterUser({
        axios: {
          headers: {
            'X-Recaptcha-Token': recaptchaToken,
          },
        },
      });

    
    const providerValue = useMemo<IModalTokenContextValue>(() => ({
        registerUserMutation,
        recaptchaToken,
        setRecaptchaToken,
      }), [registerUserMutation, recaptchaToken]);
      
    return (
        <modalTokenContext.Provider value={providerValue}>
            {children}
        </modalTokenContext.Provider>
    )
}