// mongoose:
//- داة داخل ال مونجو يساعدك في التعامل معها
//- وهي هياكل البيانات لتحديد شكل المستند  schema تعريف ال 

/* 
const mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/dbusers") 

const Users = mongoose.model("users", {name: String})

const user = new Users ({name : 'menna'})

user.save()
.then(res => console.log(`all done ${res} ✔️`))
.catch(err => console.log(`${err}🔴`))
 */
/////////////////////////////////////////
const express = require("express")

const app = express()

const port = process.env.PORT || 3000

require("./db/mongoose")
const userRouter = require("./routes/users")
app.use(express.json())
app.use(userRouter)


app.listen(port,()=>{
    console.log(`server open on http://localhost:${port}`)
})























