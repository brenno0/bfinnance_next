"use client"
import { DataTable } from "@/components/Datatable"
import { columns } from "./utils/columns";

export interface ITransactions {
    billing:string;
    bank:string;
    type:'INCOME' | 'EXPENSE';
    amount:number | string;
}



export const TableInfos = () => {
    const data:ITransactions[] = [
        {
            amount:12,
            bank:'ITAU',
            billing: 'Amazn',
            type:'EXPENSE'
        },
        {
            amount:12,
            bank:'ITAU',
            billing: 'Salary',
            type:'INCOME'
        }
    ] 
    
    return (
        <DataTable columns={columns} data={data} />
    )
}