const cookieParser = require("cookie-parser")
const express = require("express")
const mongoose = require("mongoose")
const router = require("./routes/authroutes.js")
const cors = require('cors')
const adminProductsRouter = require('./routes/admin/product-routes.js')
const adminOrderRouter = require('./routes/admin/order-routes.js')

const shopProductRouter = require('./routes/shop/product-routes.js')
const shopCartRouter = require('./routes/shop/cart-routes.js')
const shopAddressRouter = require('./routes/shop/address-routes.js')
const shopOrderRouter = require('./routes/shop/order-routes.js')
const shopSearchRouter = require('./routes/shop/search-routes.js')
const shopReviewRouter = require('./routes/shop/review-routes.js')


const commonFeatureRouter = require('./routes/common/feature-routes.js')











const app = express()

const PORT = process.env.PORT || 3000
app.use(cors({
    origin : 'http://localhost:5173',
    methods:['GET','POST','DELETE','PUT'],
    allowedHeaders:[
        "content-type",
        "Authorization",
        "Cache-Control",
        "Expires",
        "Pragma"
    ],
    credentials : true
}))

app.use(cookieParser())
app.use(express.json())
app.use('/api/auth', router)
app.use('/api/admin/products',adminProductsRouter)
app.use('/api/admin/orders',adminOrderRouter)

app.use('/api/shop/products',shopProductRouter)
app.use('/api/shop/cart',shopCartRouter)
app.use('/api/shop/address',shopAddressRouter)
app.use('/api/shop/order',shopOrderRouter)
app.use('/api/shop/search',shopSearchRouter)
app.use('/api/shop/review',shopReviewRouter)


app.use('/api/common/feature',commonFeatureRouter)








app.listen(PORT,()=>console.log(`Server is running on a port ${PORT}`))


// Use separate file for this and import/use the file here
mongoose.connect('mongodb+srv://sarankumar742001_db_user:E3PwxB8mUAbNVdtM@cluster0.8v9wvzj.mongodb.net/')
.then(()=>console.log("Mongo DB Connected...."))
.catch((error)=>console.log(error))