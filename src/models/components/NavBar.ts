/* eslint-disable @typescript-eslint/no-explicit-any */
import { Sidebar } from "@/components/ui/sidebar";

export interface IUser {
    id:string;
    name:string;
    email:string;
    createdAt:Date;
    avatar:string;
}

export interface IDecodedToken  {
    name:string;
    iat:number;
}

export interface ISubItems {
    title: string
    url: string
}
  
export interface  ICategories {
    name:string;
    items: IItems[];
}
export interface IItems {
    name: string
    url: string
    icon: any,
    items?: ISubItems[];
    isDroppable?: boolean,
}
  
  
export interface IAppSideBarProps extends React.ComponentProps<typeof Sidebar> {
    readonly user:IUser;
}