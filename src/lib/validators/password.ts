export const capitalLetters = (val:string) => /[A-Z]/.test(val);

export const atLeastOneNumber = (val:string) =>  /[0-9]/.test(val)

export const atLeastOneSpecialCharacter = (val:string) => /[!@#$%^&*(),.?":{}|<>]/.test(val)