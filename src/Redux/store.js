//import { legacy_createStore } from "redux";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { batreducer, padreducer } from "./Product/Productreducer";
import logger from "redux-logger";

//const store = legacy_createStore(Productreducer)
const rootreducer = combineReducers({bat : batreducer,pad:padreducer})
const store = configureStore({reducer:rootreducer,middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
})

export default store;