import { connect } from "react-redux"
import makeOrder from "../Redux/Product/ProductAction"
import { BUY_BAT, BUY_PAD } from "../Redux/Product/Actiontype"

const Productcontainer = (props) => {
    return (
        <div>
            <h3>Welcome to React Developer</h3>
            <div>
                <h4>Number Of cricket BAT : {props.noOfBat}</h4>
                <button onClick={() =>{ props.makeOrder(BUY_BAT)}}>Make order BAT</button>
            </div>
              <div>
                <h4>Number Of cricket PAD : {props.noOfPad}</h4>
                <button onClick={() => {props.makeOrder(BUY_PAD)}}>Make order PAD</button>
            </div>

        </div>
    )
}

const maptoStateprops = (state) => {
    return {
        noOfBat: state.bat.noOfBat,
        noOfPad: state.pad.noOfPad
    }
}

const maptodispatchProp = (dispatch) => {
    return {
        makeOrder: (PRODUCT_TYPE) => dispatch(makeOrder(PRODUCT_TYPE))
    }
}

export default connect(maptoStateprops, maptodispatchProp)(Productcontainer);