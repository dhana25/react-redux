import { useDispatch, useSelector } from "react-redux";
import makeOrder from "../Redux/Product/ProductAction";
import { BUY_BAT } from "../Redux/Product/Actiontype";

const Product = () => {
    const  selec = useSelector((state) => state.bat.noOfBat)
    const  dispatch = useDispatch()
    return (
        <div>
            <div>
                <h4>Number Of cricket BAT : {selec} </h4>
                <button onClick={() => dispatch(makeOrder(BUY_BAT))}>Make order BAT</button>
            </div>
        </div>
    )
}

export default Product;