const express = require("express")
const Users = require("../models/users")

const router = express.Router()

router.post("/users" , (req , res)=>{
    console.log(req.body)

    const user = new Users(req.body)
    user.save()
    .then(user => res.status(200).send(user))
    .catch(err => res.status(400).send(err))
})
module.exports = router