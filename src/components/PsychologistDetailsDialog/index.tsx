/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { useCallback, useEffect, useState } from "react";
import { IPsychologistsDialogProps } from "@/models/components/psychologistDetailsDialog";
import { getPsychologistById } from "@/services/psychologist-controller/psychologist-controller";
import { useToast } from "@/hooks/use-toast";
import { getError } from "@/lib/notifications/utils";
import { PsychologistDetailResponseDTO } from "@/model";
import { Button } from "../ui/button";
import { BadgeCheck, BriefcaseBusiness, Coffee, Heart, Info, Mail, SendHorizontal, Sofa, Star, TableOfContents, Users } from "lucide-react";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";
import { HiOutlineMail } from "react-icons/hi";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { BsFillTelephoneFill } from "react-icons/bs";

export const PsychologistDetailsDialog = ({ children, psychologistId }:IPsychologistsDialogProps) => {
     
    const [isOpen, setIsOpen] = useState(false);

    const { showErrorToast } = useToast()

    
    const [professional, setProfessional] = useState<PsychologistDetailResponseDTO>({});
    const [isLoading, setIsLoading] = useState(false);

    const socials = {
        ['Email']: <HiOutlineMail color="#45877b" size={24}/>,
        ['Linkedin']: <FaLinkedin color="#45877b" size={24}/>,
        ['Instagram']: <FaInstagram color="#45877b" size={24}/>,
        ['Telefone']: <BsFillTelephoneFill color="#45877b" size={24}/>,
    }
    
    const fetchPsychologist = useCallback(async () => {
        try {
            setIsLoading(true);
            const { data } = await getPsychologistById(psychologistId);
            setProfessional(data);
        }catch(err:any) {
            showErrorToast({ errorDescription: getError(err) });
        }finally {
            setIsLoading(false);
        }
    },[psychologistId, showErrorToast])

    useEffect(() => {
        if(isOpen) fetchPsychologist();
    },[isOpen])
    
    const handleOpenChange = (open:boolean) => {
        setIsOpen(open);
    }

    const handleClose = () => {
        setIsOpen(false); 
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild >
                <div>
                    {children}
                </div>
            </DialogTrigger>
            
            <DialogContent className="rounded-lg bg-white/90 min-w-[100vw] md:min-w-[60vw]" onEscapeKeyDown={handleClose} onPointerDownOutside={handleClose} onAbort={handleClose} >
                <DialogHeader>
                   {isLoading ? (
                    <div className="flex flex-col gap-5" >
                        <div className="flex gap-5 w-full" >
                            <Skeleton className="rounded-full w-32 h-32 bg-base-300" />
                            <div className="w-1/2" >
                                <Skeleton className="w-full h-4 mt-8 bg-base-300" />
                                <Skeleton className="w-1/4 h-4 mt-8 bg-base-300" />
                                <Skeleton className="w-1/6 h-4 mt-8 bg-base-300" />
                            </div>
                        </div>
                    </div>
                    
                    
                   ) : (
                      <DialogTitle className="text-2xl text-center text-base-700" >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }} 
                            transition={{ duration: 0.5, ease: "easeOut" }} 
                            className="flex items-center"
                        >
                        <div className="shrink-0 w-32 h-32 relative">
                            <img
                                src={professional?.profileImageUrl}
                                alt={`Imagem de ${professional?.name}`}
                                className="rounded-full object-cover w-full h-full absolute inset-0"
                            />
                            <BadgeCheck fill="#45877b" color="#fff" className="absolute right-3 bottom-0" />
                        </div>
                        <div className="text-left ml-4 w-full flex justify-between">
                            <div>
                                <div className="flex gap-2 w-full" >
                                    <p className="text-base-800 text-2xl" >{professional.name}</p>
                                    <Button variant="ghost" size="icon" className="text-primary">
                                       {professional.favorite ? <Heart fill="#45877b" color="#45877b" className="size-6" /> : <Heart className="size-6" />} 
                                    </Button>
                                </div>
                                <p className="text-xs text-base-400" >CRP: {professional?.crp?.slice(0, 2) + "/" + professional?.crp?.slice(2)}</p>
                                <div className="mt-1">
                                    <p className="text-xs text-base-800 w-full flex items-center gap-[2px]" >
                                        <Star fill="#45877b" color="#45877b" size={12} />
                                        {professional.rating} 
                                        <span className="text-base-300" >
                                            ({professional.reviewCount})
                                        </span>
                                    </p>
                                    <p className=" mt-1 text-base font-bold cursor-pointer transition duration-150 active:scale-95 active:brightness-90 text-primary underline-offset-4 hover:underline"  >
                                        Ver perfil
                                    </p>
                                </div>
                            </div>
                            <Button className="mr-10" >
                                
                                Entrar em contato
                                <SendHorizontal />
                            </Button>
                        </div>
                        </motion.div>
                    </DialogTitle>
                   )}
                </DialogHeader>
                    {isLoading ? (
                        <div className="flex w-full gap-5">
                            <Skeleton className="w-1/2 h-32 mt-8 bg-base-300" />
                            <Skeleton className="w-1/2 h-32 mt-8 bg-base-300" />
                        </div>
                    ) : (
                        <div className="w-full flex gap-5" >
                            <div className="w-4/6 h-full bg-white mt-8 rounded-md" >
                                <div className="flex items-center gap-2 pt-4 px-10" >
                                    <Info fill="#45877b" color="#fff" size={14} />
                                    <p className="text-primary rounded-md text-xs font-bold" >
                                        Experiência
                                    </p>

                                </div>
                                <div className="text-start px-10 mt-3" >
                                    <div className="flex flex-wrap gap-2 justify-between" >
                                        
                                        <p className="font-bold text-base-800 text-xs flex gap-1 items-center" > <BriefcaseBusiness size={10} fill="#4f4f4f" /> Abordagem: <span className="font-normal" > {professional?.approaches?.map(a => a.description).join(", ")}</span></p>
                                        <p className="font-bold text-base-800 text-xs flex gap-1 items-center" > <Users size={10} fill="#4f4f4f" /> Período: <span className="font-normal" >{professional?.availabilities?.map(a => a.description).join(", ")}</span></p>
                                    </div>
                                    <p className="font-bold text-base-800 text-xs flex gap-1 items-center mt-2" ><Coffee size={10} fill="#4f4f4f" /> Público: <span className="font-normal" >{professional?.audiences?.map(a => a.description).join(", ")}</span></p>

                                    <Separator className="mt-6" />
                                </div>
                                <div className="mt-3 flex items-center gap-2  px-10" >
                                    <TableOfContents fill="#45877b" color="#45877b" size={14} />
                                    <p className="text-primary text-xs text-start font-bold" >Sobre mim</p>
                                </div>
                                <div className="px-10 overflow-auto text-xs text-justify mt-3 text-base-800">
                                    {professional.description?.split('\n').map((line, index) => (
                                        <span key={index}>
                                        {line?.replace(/\\n/g, '\n')}
                                        <br />
                                        </span>
                                    ))}
                                </div>


                            </div>
                            <div className="w-2/6 bg-white mt-8 h-[45%] rounded-md" >
                                <div className="flex items-center justify-center gap-2 pt-4 px-10" >
                                    <Sofa fill="#45877b" color="#45877b" size={14} />
                                    <p className="text-primary rounded-md text-xs font-bold" >
                                        Áreas de atuação
                                    </p>

                                  
                                </div>
                                <div className="w-full mt-4 flex justify-start px-8 flex-wrap gap-2 ">
                                    {professional?.specialties?.map((s, i) => (
                                    <span
                                        key={`specialty-${i}`}
                                        className="bg-base-700 px-2 text-xs rounded-full py-px text-white font-semibold"
                                    >
                                        {s.description}
                                    </span>
                                    ))}
                                </div>
                                <Separator className="mt-4" />

                                <div className="flex flex-col  justify-center items-center gap-2 pt-4 px-10" >
                                   <div className="flex gap-2" >
                                        <Mail fill="#45877b" color="#fff" size={14} />
                                        <p className="text-primary rounded-md text-xs font-bold" >
                                            Contato
                                        </p>
                                   </div>
                                    <div className="flex gap-2" >
                                        {professional.contacts?.length === 0 && (<div className="mt-3" >Sem contatos</div>)}
                                        {professional?.contacts?.map((contact) => (
                                            <div key={contact.description} >
                                                <Button variant='ghost' >
                                                    {contact.contactType?.description && contact.contactType.description  in socials ? socials[contact?.contactType.description as keyof typeof socials] : null}
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    )}
                <DialogFooter>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="mt-6 flex justify-center w-full"
                    >
                        
                    </motion.div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}