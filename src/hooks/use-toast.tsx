import { CircleCheck, CircleX } from "lucide-react"
import { toast } from "sonner"

    

export const useToast = () => {
  const showErrorToast = ({ errorDescription }: { errorDescription:string; }) => {
    toast.error('Oops', {
      description: errorDescription,
      actionButtonStyle: {  
        backgroundColor: '#5e3bee',
      },
      icon: <CircleX className="text-primary" />,
      action: {
        label: "Unterstood",
        onClick: () => console.log("Entendido clicado"),
      },
    })
  }

  const showSuccessToast = ({ successMessage, successDescription }: { successMessage:string; successDescription?:string }) => {
    toast.error(successMessage, {
        description: successDescription,
        actionButtonStyle: {  
          backgroundColor: '#5e3bee',
        },
        icon: <CircleCheck className="text-primary" />,
        action: {
          label: "Understood",
          onClick: () => console.log("Entendido clicado"),
        },
      })
  }

  return {
    showErrorToast,
    showSuccessToast
  }
}
