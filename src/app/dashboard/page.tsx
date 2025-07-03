import { Separator } from "@/components/ui/separator";
import { BanknoteArrowDown, Bell, Landmark, LayoutDashboard } from "lucide-react";
import { TableInfos } from "./ui";
export default function Dashboard () {
    return (
        <div className="w-full px-4" >
            <div className="flex justify-end m-6" >
                <Bell color="#5e3bee" />
            </div>
            <Separator />

            <div className="w-full flex justify-start mt-8" >
                <p className="color-primary flex gap-1 text-primary" >
                    <LayoutDashboard />
                    Dashboard
                </p>
            </div>

            <div className="mt-8 gap-2 flex items-center" >
                <div className="flex items-center justify-center rounded-2xl w-12 h-12 bg-base-900 " >
                    <Landmark color="#FFF" />
                </div>
                <p className="text-3xl font-bold" >Billings Summary</p>
            </div>

            <div className="mt-14 flex gap-8 w-full" >
                <div className=" w-1/3 rounded border border-primary-50 border-solid pt-5 pl-5" > 
                   <div className="flex gap-9 ">
                        <div className="flex items-center justify-center rounded-2xl w-12 h-12 bg-primary-400 " >
                                <BanknoteArrowDown color="#FFF" />
                        </div>
                        <p className="text-base font-bold" >Expenses</p>
                   </div>
                   <div className="w-full pb-6">
                        <p className="text-center  w-full font-bold text-primary text-2xl md:text-4xl" >R$ 2.500,00</p>
                   </div>
                </div>
                <div className=" w-1/3 rounded border border-primary-50 border-solid pt-5 pl-5" > 
                   <div className="flex gap-9 ">
                        <div className="flex items-center justify-center rounded-2xl w-12 h-12 bg-primary-400 " >
                                <BanknoteArrowDown color="#FFF" />
                        </div>
                        <p className="text-base font-bold" >Earnings</p>
                   </div>
                   <div className="w-full pb-6">
                        <p className="text-center  w-full font-bold text-primary text-2xl md:text-4xl" >R$5.700,00</p>
                   </div>
                </div>
                <div className=" w-1/3 rounded border border-primary-50 border-solid pt-5 pl-5" > 
                   <div className="flex gap-9 ">
                        <div className="flex items-center justify-center rounded-2xl w-12 h-12 bg-primary-400 " >
                                <BanknoteArrowDown color="#FFF" />
                        </div>
                        <p className="text-base font-bold" >Signatures</p>
                   </div>
                   <div className="w-full pb-6">
                        <p className="text-center  w-full font-bold text-primary text-2xl md:text-4xl" >R$ R$250,00</p>
                   </div>
                </div>
            </div>
            <div className="mt-3" >
                <TableInfos />
            </div>

            
        </div>
    )
}