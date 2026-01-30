const express = require("express")
const app = express()
const cors = require("cors")
const port = 4000 || 5000
const routes = require("./userRoute/routes")
const { default: connectDB } = require("./model/dbconn")

app.use(express.json())
app.use(cors())
app.use(routes)

app.listen(port, ()=>{
     connectDB()
    console.log(`server is running on the port ${port}`)
})