import { parseDate } from "@internationalized/date";
import moment from "moment";

export function parseDateForDatePicker(dateStr: string | Date) {
    const date = moment(dateStr).format('DD/MM/YYYY');
    const [day, month, year] = date.split('/');
    return parseDate(`${year}-${month}-${day}`);
}