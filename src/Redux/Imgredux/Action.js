import axios from "axios"
import { FETCH_IMG_FAILURE, FETCH_IMG_REQUEST, FETCH_IMG_SUCCESS } from "./ActionType"

export const fetchImgreq = () => {
    return {
        type: FETCH_IMG_REQUEST
    }
}

export const fetchImgsuc = (data) => {
    return {
        type: FETCH_IMG_SUCCESS,
        payload: data
    }
}

export const fetchImgerr = (err) => {
    return {
        type:FETCH_IMG_FAILURE,
        payload:err
    }
}

export const fetchImglist = () => {
    return (dispatch) => {
        dispatch(fetchImgreq);
        axios.get('https://jsonplaceholder.typicode.com/photos').then(rep => {
            let _list = rep.data
            dispatch(fetchImgsuc(_list))
        }).catch(err => {
             dispatch(fetchImgerr(err.message))
        })
    }
}