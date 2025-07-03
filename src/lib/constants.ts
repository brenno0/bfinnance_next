import { MaskitoOptions } from "@maskito/core";

export const MASKS = {
    CPF_MASK: {
        mask: [
            /\d/, /\d/, /\d/, '.', 
            /\d/, /\d/, /\d/, '.', 
            /\d/, /\d/, /\d/, '-', 
            /\d/, /\d/
        ],
    } as MaskitoOptions,
    DATE_MASK: {
        mask: [
            /\d/, /\d/, '/', 
            /\d/, /\d/, '/', 
            /\d/, /\d/, /\d/, /\d/
        ],
    } as MaskitoOptions
}