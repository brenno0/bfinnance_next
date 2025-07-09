import { ICategories } from "@/models/components/NavBar";
import { LayoutDashboard } from "lucide-react";

export const categories:ICategories[] = [
 {
     name:'User',
    items:[
        {
            name:'Dashboard',
            icon:LayoutDashboard,
            url:'/dashboard',
        }
    ],
 }
] 