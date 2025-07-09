import { Separator } from "@/components/ui/separator";
import { BanknoteArrowDown, Bell, Landmark, LayoutDashboard } from "lucide-react";
import { TableInfos } from "./ui";
import { listTransactions } from "@/generated";
import { getServerCookie } from "@/lib/server/authToken";
import { SIGNATURES } from "@/enums/signatures";
import { SearchParams } from "nuqs";
import { loadDashboardSearchParams } from "./ui/utils/server/searchParams";

type PageProps = {
    searchParams: Promise<SearchParams>
}

export default async function Dashboard ({ searchParams }: Readonly<PageProps>) {

    const authToken = await getServerCookie('authToken')
    
    const { amount, finalDate, startDate } = await loadDashboardSearchParams(searchParams)
    console.log('BRENNO',amount, finalDate, startDate)
    const formattedAmount = amount !== 0 ? String(amount) : undefined;

    const { data } = await listTransactions({ amount:formattedAmount, startDate:startDate, finalDate: finalDate }, { headers: { "Authorization": `Bearer ${authToken?.value}` }  });

    const totalEarnings = data.reduce((total, transaction) => {
        if (transaction.type === 'INCOME') {
            total += transaction.amount;
        }
        return total;
    }, 0)

    const formattedToPositiveTotalEarnings = Number(totalEarnings.toFixed(2)) * -1;
    
    const totalExpenses = data.reduce((total, transaction) => {
        if (transaction.type === 'EXPENSE') {
            total += transaction.amount;
        }
        return total;
    }, 0);

    const totalSignatures = data.reduce((total, transaction) => {
        if (SIGNATURES.includes(transaction.description)) {
            total += transaction.amount;
        }
        return total;
    }, 0)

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
                        <p className="text-center  w-full font-bold text-primary text-2xl md:text-4xl" >R$ {totalExpenses.toFixed(2)}</p>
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
                        <p className="text-center  w-full font-bold text-primary text-2xl md:text-4xl" >R${formattedToPositiveTotalEarnings.toFixed(2)}</p>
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
                        <p className="text-center  w-full font-bold text-primary text-2xl md:text-4xl" >R$ {totalSignatures.toFixed(2)}</p>
                   </div>
                </div>
            </div>
            <div className="mt-3" >
                <TableInfos transactionsData={data} />
            </div>

            
        </div>
    )
}