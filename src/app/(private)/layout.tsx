"use client"
import { AppSidebar } from "@/components/Navbar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useGetUser } from "@/generated";
import { IUser } from "@/models/components/NavBar.ts";


const PrivateLayout = ({ children }: { children: React.ReactNode }) => {


    const twelveHoursInMilliseconds = 1000 * 60 * 60 * 12
    const { data } = useGetUser({ query: { staleTime: twelveHoursInMilliseconds },}) 

    const user:IUser = { 
        ...data?.data as unknown as IUser,
        avatar:`https://ui-avatars.com/api/?name=${data?.data.name}&background=random`,
        email:data?.data.email as string,
    }  

    return (
        <div className="flex  min-h-screen w-full">
            <AppSidebar user={user} className="shadow-md" />
            <div className="w-full" >
                <div className="w-full items-center flex bg-white/90 backdrop-blur shadow-md h-14 fixed  z-[9]" >
                    <SidebarTrigger className="ml-2 text-primary" />
                </div>
                <main className="flex-1 transition-[margin] duration-200 ease-in-out group-data-[collapsible=icon]:ml-[1rem] mx-[1rem]">
                    {children}
                </main>
            </div>
        </div> 
    )
}

export default PrivateLayout;
