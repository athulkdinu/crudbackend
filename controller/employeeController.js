const { json } = require("express");
const employees = require("../model/empModel");

exports.addEmpController= async(req,res)=>{
    const{empname,empDesg,empSalary}=req.body
    console.log(empname,empDesg,empSalary);
    try {
        const existingEmployee =await employees.findOne({empname})
        if(existingEmployee){
            res.status(401).json(`Employee already exist`)
        }
        else{
            const newEmployee =new employees({
                empname,empDesg,empSalary
            })
            await newEmployee.save()
            res.status(200).json(newEmployee)
        } 
        
    } catch (error) {
        res.status(500).json(error)
        
    }
    
}


//get all employees

exports.getAllEmployeeController=async(req,res)=>{
    try {
        const allemployees =await employees.find()
        res.status(200).json(allemployees)
    } catch (error) {
        res.status(500).json(error)
    }
}

//get a  employee
 
exports.getAEmployeeController=async(req,res)=>{
    const {id}=req.params
    try {
 const employee = await employees.findById(id); 
        res.status(200).json(employee)
    } catch (error) {
        res.status(500).json(error)
    }
}

//update a employee

exports.updateEmployeeController=async(req,res)=>{
    const{_id,empname,empDesg,empSalary}=req.body

    try {
  const employee=  await employees.findByIdAndUpdate({_id},{empname,empDesg,empSalary},{new:true}); 
        res.status(200).json(employee)
    } catch (error) {
        res.status(500).json(error)
    }
}

//delete emp

exports.deleteEmployeeController=async(req,res)=>{
       const {id}=req.params

    try {
  await employees.findByIdAndDelete(id)
        res.status(200).json("employee delete")
    } catch (error) {
        res.status(500).json(error)
    }
}
