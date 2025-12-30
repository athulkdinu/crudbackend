const mongoose = require("mongoose")

const empSchema = new mongoose.Schema({
    empname: {
        type: String,
        required: true
    },
    empDesg: {
        type: String,
        required: true
    },
    empSalary: {
        type: String,
        required: true
    },
    

})

const employees = mongoose.model("employees", empSchema)
module.exports = employees