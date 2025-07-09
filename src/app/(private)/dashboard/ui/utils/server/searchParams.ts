import { parseAsFloat, createLoader, parseAsString } from 'nuqs/server'
 
// Describe your search params, and reuse this in useQueryStates / createSerializer:
export const dashboardSearchParams = {
    bank: parseAsString.withDefault(''),
    amount: parseAsFloat.withDefault(0),
    startDate: parseAsString.withDefault(''),
    finalDate: parseAsString.withDefault(''),
}
 
export const loadDashboardSearchParams  = createLoader(dashboardSearchParams)