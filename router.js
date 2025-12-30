const express = require("express");
const { addEmpController, getAllEmployeeController, getAEmployeeController, updateEmployeeController, deleteEmployeeController } = require("./controller/employeeController");
const router = express.Router()

//add emp

router.post("/addemp",addEmpController)


//get all emp

router.get("/all-employees",getAllEmployeeController)

//get a emp

router.get("/get-emp/:id",getAEmployeeController)

//update emp

router.put("/update-emp",updateEmployeeController)

//delete

router.delete("/remove-emp/:id",deleteEmployeeController)

module.exports = router