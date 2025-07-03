import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import { ITransactions } from ".."

export  const columns:ColumnDef<ITransactions>[] = [
        {
            accessorKey: "billing",
            header: ({ column }) => {
                return (
                  <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                  >
                    Billing
                    <ArrowUpDown />
                  </Button>
                )
              },
            
            cell: ({ row }) => (
              <div className="capitalize">{row.getValue("billing")}</div>
            ),
          },
          {
            accessorKey: "bank",
            header: ({ column }) => {
              return (
                <Button
                  variant="ghost"
                  onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                  Bank
                  <ArrowUpDown />
                </Button>
              )
            },
            cell: ({ row }) => <div className="lowercase">{row.getValue("bank")}</div>,
          },
          {
            accessorKey: "type",
            header: "Type",
            cell: ({ row }) => (
              
              // <div className={`capitalize ${row.getValue("type") === 'EXPENSE' ? 'text-red-500' : 'text-emerald-500' }`}>{row.getValue("type")}</div>
              <div className='capitalize text-center'>{row.getValue("type") === 'EXPENSE' ? (
                <div className="h-6 w-20 flex items-center justify-center bg-error-primary text-white rounded-full" >
                   {String(row.getValue("type")).toLowerCase()}
                </div>
              ) : (
                <div className="h-6 w-20 flex items-center justify-center bg-primary text-white rounded-full" >
                  {String(row.getValue("type")).toLowerCase()}
                </div>
              ) }</div>
            ),
          },
          {
            accessorKey: "amount",
            header: ({ column }) => {
              return (
                <Button
                  variant="ghost"
                  onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                  Billing
                  <ArrowUpDown />
                </Button>
              )
            },
            cell: ({ row }) => {
              const amount = parseFloat(row.getValue("amount"))
        
              // Format the amount as a dollar amount
              const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "BRL",
              }).format(amount)
        
              return <div className=" font-medium">{formatted}</div>
            },
          },
          {
            id: "actions",
            enableHiding: false,
            cell: ({ row }) => {
              const payment = row.original
        
              return (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                      onClick={() => navigator.clipboard.writeText(payment.id)}
                    >
                      Copy payment ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>View customer</DropdownMenuItem>
                    <DropdownMenuItem>View payment details</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )
            },
          },
    ]