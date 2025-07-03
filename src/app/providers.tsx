'use client'

import { SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useEffect, useState } from "react";
import Cookies from 'js-cookie'
import { setBearerToken } from "@/lib/requests/axios";

const Providers = ({ children }: {children:ReactNode}) => {
  const [queryClient,] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus:true,
        staleTime: 1000 * 60 * 3, // 3 minutes
      },
   
    },
  }))

  
  const bearerToken = Cookies.get('authToken')
  
  useEffect(() => {
    setBearerToken(bearerToken)   
  },[bearerToken])

  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        {children}
      </SidebarProvider>
    </QueryClientProvider>
  )
}

export default Providers