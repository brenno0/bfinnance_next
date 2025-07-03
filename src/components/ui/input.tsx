"use client"

import { InputProps, InputStandardProps } from "@/app/models/components/Input";
import { cn } from "@/lib/utils";
import { Label } from "@radix-ui/react-label";
import { useEffect, useState } from "react";

function Input({
  className,
  type,
  value,
  onChange,
  errorMessage,
  label,
  ...props
}: Readonly<InputProps>) {
  
  const [errorMessageProp, setErrorMessageProp] = useState<string |undefined>("");
  const hasErrorMessage = errorMessageProp !== "";
  const [hasValue, setHasValue] = useState(false)

  const getStyles = (firstStyle: string, secondStyle: string) => {
    return hasErrorMessage && hasValue ? firstStyle : secondStyle;
  }

  const labelStyleClasses = getStyles("text-red-500", "text-default-950");
  const inputBorderStyleClasses = getStyles("border-red-500", "border-input");
  const inputBorderFocusStyleClasses = getStyles("border-red-500", "border-primary");
  const ringStyleClasses = getStyles("ring-red-500/20", "ring-primary/50");

  useEffect(() => {
    setErrorMessageProp(errorMessage);
    setHasValue(value !== '')
  }, [errorMessage, value]);

  return (
    <>
      <Label htmlFor="input" className={`${labelStyleClasses} font-bold text-sm`}>
        {label}
      </Label>
      <input
        type={type}
        id="input"
        value={value ?? ""}
        onChange={(e) => onChange(e)}
        className={cn(
          `file:text-foreground !mt-[6px] placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground  flex h-9 w-full min-w-0 rounded-sm border bg-transparent px-3 py-5 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1`,
          `focus-visible:${inputBorderFocusStyleClasses}`,
          `focus-visible:${ringStyleClasses} focus-visible:ring-[3px]`,
          "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
          inputBorderStyleClasses,
          className,
        )}

        {...props}
      />
      <p className="mt-2 text-xs text-red-600">{hasValue ? errorMessageProp : ""}</p>
    </>
  );
}


function InputStandard({ label, className, errorMessage, inputChange, value, ...props }: Readonly<InputStandardProps>) {
  
  const [errorMessageProp, setErrorMessageProp] = useState('')
  const hasErrorMessage = errorMessage !== '';
  const hasValue = value !== '';

  const getStyles = (firstStyle:string, secondStyle:string) => {
    return hasErrorMessage && hasValue ?  firstStyle : secondStyle;
  }

  const labelStyleClasses = getStyles('text-red-600', 'text-primary')
  const inputBorderStyleClasses = getStyles('border-red-500', 'border-gray-400')
  const inputBorderFocusStyleClasses = getStyles('border-red-500','border-primary')

  useEffect(() => {
    setErrorMessageProp(errorMessage)
  }, [errorMessage])
  
  return (
    <div className="flex flex-col w-full" >
      <div className="relative w-full">
        <input
          {...props}
          id={label}
          value={value ?? ""}
          onChange={(e) => {if(inputChange) inputChange(e);}}
          className={cn(
            `peer w-full border-b ${inputBorderStyleClasses} bg-transparent p-2 outline-none transition-all duration-200 focus:${inputBorderFocusStyleClasses}`,
            "placeholder-transparent",
            className
          )}
        />
        <label
          className={cn(
            "absolute left-2 text-gray-500 transition-all duration-200",
            value
              ? `bottom-10 text-sm ${labelStyleClasses}`
              : `bottom-2 peer-focus:bottom-10 peer-focus:text-sm peer-focus:${labelStyleClasses} ${errorMessageProp && 'text-red-600'} `
          )}
          htmlFor={label}
        >
          {label}
        </label>
      </div>
      <p className="mt-2 text-red-600" >{errorMessageProp}</p>
    </div>
  );
}



export { Input, InputStandard }
