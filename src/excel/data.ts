import type { Bill, Party } from "../types"
import { dateToString } from "../util"

export const TITLE_DATA = "INDIAN PLASTIC INDUSTRIES"
export const SUBTITLE_DATA =
    "Manufacturers of all kinds of complimentary bags, specially in school, college bags and seminar bags."

export const SUBTITLE_ADDRESS_DATA =
    "#26 2nd Floor, 3rd Cross, J.M. Lane, Balepet, Bangalore-560 053"
export const GSTIN_DATA = "GSTIN : 29AFDPZ9565P1Z2"

export const PH_DATA = "Ph : 080 22259954\nMob : 9886700044"

export const BILL_TITLE_DATA = "TAX INVOICE"

export const TNC_HEADER_DATA = "TERMS AND CONDITIONS\n"

export const TNC_DATA = `1. We are not responsible for loss or damage in transit.
2. All disputes subject to Bangalore Jurisdiction only.
3. Our responsibility ceases as soon as the goods leave our premises.
4. Goods once sold cannot be taken back or exchanged.`

export const SIGNATORY_DATA = `INDIAN PLASTIC INDUSTRIES



Authorised Signatory`

export const BANK_LINE_1 = "Bank Name   : Canara Bank"
export const BANK_LINE_2 = "Bank Branch : NR Road branch, Bangalore"
export const BANK_LINE_3 = "A/C No.     : 04381010008246"
export const BANK_LINE_4 = "IFSC Code   : CNRB0000410"

export const getPartyTin = (partyDetails: Party) =>
    "GSTIN : " + partyDetails.tin

export const getBillDetails = (bill: Bill) =>
    `Invoice No.   :${bill.invoice}
Date          :${dateToString(new Date(bill.date))}
Transport     :${bill.transport}
Payment Terms :${bill.paymentTerms}
ESUGAM No.    :${bill.esugam}`

export const getCopyName = (copy: 1 | 2 | 3) => {
    switch (copy) {
        case 1:
            return "Original Copy"
        case 2:
            return "Duplicate Copy"
        case 3:
            return "Triplicate Copy"
    }
}
