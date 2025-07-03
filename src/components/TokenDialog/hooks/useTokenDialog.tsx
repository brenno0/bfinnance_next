import { useContext } from "react";
import { modalTokenContext } from "../context";

export const useTokenDialog = () => {
    return useContext(modalTokenContext);
}