
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { JSX, ReactNode } from "react/";

interface IModalProps {
    modalTitle:string;
    modalDescription:string;
    children: ReactNode;
    actions:JSX.Element;
    modalBodyTemplate?: JSX.Element;
    modalHeadTemplate?: JSX.Element;
}

export const Modal = ({ modalTitle, modalDescription, modalBodyTemplate, modalHeadTemplate, children, actions}:IModalProps) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent >
                <DialogHeader>
                {modalHeadTemplate}
                <DialogTitle className="text-2xl text-center text-base-700" >{modalTitle}</DialogTitle>
                <DialogDescription className="text-xs text-center">
                    {modalDescription}
                </DialogDescription>
                </DialogHeader>
                    {modalBodyTemplate}
                <DialogFooter>
                    {actions}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )    
}