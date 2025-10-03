import {configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice"
import AdminProductSlice from './admin/product-slice'
import AdminOrderSlice from './admin/order-slice'

import shoppingProductSlice from './shop/product-slice'
import shopCartSlice from './shop/cart-slice'
import shopOrderSlice from './shop/order-slice'
import shopSearchSlice from './shop/search-slice'
import shopReviewSlice from './shop/review-slice'
import commonFeatureSlice from './common-slice'










const store = configureStore({
    reducer:{
        auth: authReducer,
        AdminProducts : AdminProductSlice,
        AdminOrder : AdminOrderSlice,
        shopProducts : shoppingProductSlice,
        shopCart : shopCartSlice,
        shopOrder : shopOrderSlice,
        shopSearch : shopSearchSlice,
        shopReview : shopReviewSlice,
        commonFeature : commonFeatureSlice


    }
})

export default store