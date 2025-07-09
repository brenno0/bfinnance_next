import moment from "moment"

export const formatToNormalDate = (date: Date | string) => {
    return moment(date).format('DD/MM/YYYY')
}

export const formatFromNormalDate = (date: Date | string) => {
    return moment(date, 'DD/MM/YYYY').toDate()
}