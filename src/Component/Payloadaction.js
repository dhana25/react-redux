import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { buybat } from "../Redux/Product/ProductAction"
import { BUY_BAT } from "../Redux/Product/Actiontype"

const Payloadaction = () => {
    const noofbat = useSelector(state => state.bat.noOfBat)
    const dispatch = useDispatch()
    const [productcount,changecount] = useState(1);
    return (
        <div>
            <h3>Avaliable bat count : {noofbat}</h3><br></br>
            <input value={productcount} onChange={(e) => {changecount(e.target.value)}}></input>
            <button onClick={() => {dispatch(buybat(productcount))}}>Buy Bat</button>
        </div>
    )
}

export default Payloadaction