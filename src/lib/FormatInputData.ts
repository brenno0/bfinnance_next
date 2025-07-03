import { format, parse, isValid } from "date-fns";

export const convertDate = (date: string) => {
  const parsedDate = parse(date, 'dd/MM/yyyy', new Date());
  
  if (!isValid(parsedDate)) {
    return ''; 
  }

  return format(parsedDate, 'yyyy-MM-dd');
}

export const formatCPF = (value: string): string => {
  const digits = value.replace(/\D/g, '');
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}


export const formatCpfCnpj = (value:string) => {
  const digits = value.replace(/\D/g, '');

  if (digits.length <= 11) {
    // Formato CPF: 000.000.000-00
    return digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  } else {
    // Formato CNPJ: 00.000.000/0000-00
    return digits
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
  }
}
