
import axios, { AxiosRequestConfig } from "axios"
import Cookies from 'js-cookie'
import { redirect } from 'next/navigation'

const axiosInstance = axios.create({
  baseURL:'http://localhost:3333/'
})

axiosInstance.interceptors.request.use(
  (config) => {
    const token = Cookies.get('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('authToken')
      redirect('/sign-in')
    }
    return Promise.reject(new Error(error?.message || String(error)))
  },
)

export type RequestConfig<TData = unknown> = {
  url?: string
  method: 'GET' | 'PUT' | 'PATCH' | 'POST' | 'DELETE'
  params?: object
  data?: TData | FormData
  responseType?: 'arraybuffer' | 'blob' | 'document' | 'json' | 'text' | 'stream'
  signal?: AbortSignal
  headers?: HeadersInit
}

export type ResponseConfig<TData = unknown> = {
  data: TData
  status: number
  statusText: string
}

export type ResponseErrorConfig<TData = unknown> = {
  data: TData
  status: number
  statusText: string
}


const client = async <TData, TError = unknown, TVariables = unknown>(config: AxiosRequestConfig<FormData | TVariables>): Promise<ResponseConfig<TData>> => {
  const response = await axiosInstance.request(config)

  
  const data = response.data

  return {
    data,
    status: response.status,
    statusText: response.statusText,
  }
}

export default client