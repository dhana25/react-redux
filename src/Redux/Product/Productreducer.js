import { BUY_BAT, BUY_PAD } from "./Actiontype";

const initialObj = {
    noOfProduct : 100,
    noOfcricketBat : 100,
    noOfcricketPad : 50
}

const initBat = {
    noOfBat : 100
}

const initPad = {
    noOfPad : 50
}

export const batreducer = (state = initBat,action) => {
    switch(action.type){
        case BUY_BAT: return {
            ...state,
            noOfBat : state.noOfBat - action.payload
        }
         default : return state
    }
}

export const padreducer = (state = initPad,action) => {
    switch(action.type){
        case BUY_PAD: return {
            ...state,
            noOfPad : state.noOfPad - 1
        }
        default : return state
    }
}


// const Productreducer = (state=initialObj,action) => {
//     switch(action.type){
//         case BUY_BAT : return {
//             ...state,
//             noOfcricketBat: state.noOfcricketBat - 1
//         }
//         case BUY_PAD : return {
//             ...state,
//             noOfcricketPad: state.noOfcricketPad - 1
//         }
//         default : return state
//     }
// }

 //export default Productreducer;