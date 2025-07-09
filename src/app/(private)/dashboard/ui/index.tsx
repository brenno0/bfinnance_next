"use client";

import { DataTable } from "@/components/Datatable";
import { columns } from "./utils/columns";
import { ListTransactions200, useListTransactions } from "@/generated";
import moment from 'moment';
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { dataFiltersSchema } from "./schemas/dataFilters";
import { Button } from "@/components/ui/button";
import { Filter, Trash2 } from "lucide-react";
import InputDatePicker from "@/components/DatePicker";
import { useQueryStates, parseAsString, parseAsFloat } from "nuqs";
import { formatFromNormalDate, formatToNormalDate } from "@/lib/dates/normalPattern";
import { useRouter } from "next/navigation";
import { TooltipComponent } from "@/components/Tooltip";

export interface ITransactions {
  billing: string;
  bank: string;
  type: "INCOME" | "EXPENSE";
  amount: number | string;
}


interface TableInfosProps {
  transactionsData: ListTransactions200;
}

export const TableInfos = ({ transactionsData }: TableInfosProps) => {
  
  const {} = useListTransactions();
  
  const router = useRouter();
  const [filters, setFilters] = useQueryStates(
    {
      bank: parseAsString.withDefault(''),
      amount: parseAsFloat.withDefault(0),
      startDate: parseAsString.withDefault(''),
      finalDate: parseAsString.withDefault(''),
    },
  );


  const startOfMonth = moment().startOf('month').format('DD/MM/YYYY');
  const endOfMonth = moment().endOf('month').format('DD/MM/YYYY');

  
  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(dataFiltersSchema),
    defaultValues: {
      bank: filters.bank,
      amount: filters.amount?.toString(),
      startDate: filters.startDate ? formatFromNormalDate(filters.startDate) : formatFromNormalDate(startOfMonth),
      finalDate: filters.finalDate ? formatFromNormalDate(filters.finalDate) : formatFromNormalDate(endOfMonth),
    },
  });

  const formattedTransactions: ITransactions[] =
    transactionsData
      .map(transaction => {
        return {
          amount: transaction.amount,
          bank: 'none',
          billing: transaction.description,
          type: transaction.type,
        };
      }) ?? [];

  const handleFilter = async ({
    amount,
    bank,
    finalDate,
    startDate,
  }: {
    startDate?: Date | null;
    finalDate?: Date | null;
    bank?: string | null; 
    amount?: string | null;
  }) => {
    await setFilters({
      bank: bank ?? '',
      amount:Number(amount),
      startDate:startDate ? formatToNormalDate(startDate) : startDate,
      finalDate:finalDate ? formatToNormalDate(finalDate) : finalDate,
    }).then(() => {
      router.refresh() 
  });
  };

  const handleClearFilters = async () => {
    await setFilters({
      bank: null,
      amount: null,
      startDate: null,
      finalDate: null,
    });
    
    reset({
      bank: '',
      amount: '0',
      startDate: formatFromNormalDate(startOfMonth),
      finalDate: formatFromNormalDate(endOfMonth),
    });
    
    router.refresh();
  };

  return (
    <DataTable columns={columns} data={formattedTransactions} >
        <form onSubmit={handleSubmit(handleFilter,  (errors) => { console.log('ValidationErrors', errors)})} className="flex max-h-15 items-center w-2/3 gap-2" >
            <div className="w-1/5" >
                <Controller
                name="amount"
                control={control}
                render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                    <Input 
                    label="Amount"
                    name={name}
                    value={value as string}
                    onChange={onChange}
                    errorMessage={error?.message ?? ''}
                    onBlur={onBlur}
                    placeholder="Amount"
                    />
                )}
                />
            
            </div>

            <div className="w-1/5">
                <Controller
                name="bank"
                control={control}
                render={({ field: { name, value, onChange, onBlur }, fieldState: { error } }) => (
                    <Input 
                    label="Bank"
                    name={name}
                    value={value as string}
                    onChange={onChange}
                    errorMessage={error?.message ?? ''}
                    onBlur={onBlur}
                    placeholder="Bank"
                    />
                )}
                />
            </div>
                
            <div className="w-1/5">
                <Controller
                name="startDate"
                control={control}
                render={({ field: { name, value, onChange, onBlur } }) => (
                    <InputDatePicker 
                    label="Start Date"
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder="Start Date"
                    />
                )}
                />
            </div>

            
            <div className="w-1/5">
                <Controller
                name="finalDate"
                control={control}
                render={({ field: { name, value, onChange, onBlur } }) => (
                    <InputDatePicker 
                    label="Final Date"
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder="Final Date"
                    />
                )}
                />
            </div>
            <TooltipComponent message="Filter" >
              <Button className="mt-5" size="icon" type="submit"> <Filter fill="#FFF" /> </Button>
            </TooltipComponent>
            <TooltipComponent message="Clear Filters" type="error" >

              <Button className="mt-5 bg-rose-600 hover:bg-rose-500" onClick={handleClearFilters} size="icon"> <Trash2 fill="#FFF" /> </Button>
            </TooltipComponent>

        </form>
    </DataTable>
  )
};
