//import { legacy_createStore } from "redux";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import Productreducer, { batreducer, padreducer } from "./Product/Productreducer";

//const store = legacy_createStore(Productreducer)
const rootreducer = combineReducers({bat : batreducer,pad:padreducer})
const store = configureStore({reducer:rootreducer})

export default store;