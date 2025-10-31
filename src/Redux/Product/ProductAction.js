import { BUY_BAT } from "./Actiontype";

export const makeOrder = (PRODUCT_TYPE) => {
    return {
        type:PRODUCT_TYPE
    }
}

export const buybat = (buycount=1) => {
    return {
        type : BUY_BAT,
        payload : buycount
    }
}

export default makeOrder;