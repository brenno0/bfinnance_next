"use client"

import { useImperativeHandle, useState } from "react";
import { Button } from "../ui/button";
import { DialogHeader, DialogFooter, Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../ui/dialog";
import Image from "next/image";
import { AnimatePresence, motion } from 'framer-motion';
import { ICancelDialogProps } from "@/models/components/cancelDialog";
import cancelModalImage from '@/assets/images/CancelModalImage.svg';

export const CancelDialog = ({ ref, children, handleConfirm }:ICancelDialogProps) => {
    
    const [isOpen, setIsOpen] = useState(false);
    
    const handleClose = () => {
        setIsOpen(false); 
    };
    
    useImperativeHandle(ref, () => {
        return {
            handleClose,
        };
      }, []);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
                            src={cancelModalImage}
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
                            Tem certeza?
                        </motion.p>
                    </DialogTitle>
                    <DialogDescription className="text-xs text-center">
                        Deseja responder este questionário em seu próximo login?
                    </DialogDescription>
                </DialogHeader>
                    
                <div className="mt-3 flex flex-col items-center">
                    <AnimatePresence mode='wait' >
                       
                    </AnimatePresence>
                </div>
                
                <DialogFooter>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="mt-6 flex justify-center w-full gap-6"
                    >
                        <Button onClick={handleClose} variant="default" className="h-12 w-33 bg-red-500 hover:bg-red-500/90 active:brightness-90 ">Cancelar</Button>
                        <Button onClick={handleConfirm}  className="h-12 w-33">Confirmar</Button>
                    </motion.div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
