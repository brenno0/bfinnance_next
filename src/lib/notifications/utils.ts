import { AxiosError } from "axios"

interface ErrorResponse {
    message?: string;
}

export const getError = (error:AxiosError) => {
    const data =  error.response?.data as ErrorResponse
    return data?.message ?? 'Erro desconhecido no servidor, tente novamente mais tarde.'
}