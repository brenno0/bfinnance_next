import * as React from "react"

export interface InputStandardProps extends React.ComponentProps<"input"> {
  label: string;
  className?: string;
  errorMessage: string;
  value?:string;
  inputChange?: (e:React.ChangeEvent<HTMLInputElement>
  ) => void;
}

export interface InputProps extends React.ComponentProps<"input"> {
  className?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  errorMessage: string | undefined;
  label: string;
}