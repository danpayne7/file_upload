const express = require("express");
const bcrypt = require("bcrypt");
const { registerUser, LoginUser } = require("../controllers/user.controller");
const multer = require("multer");
const upload = require ("../middlewares/upload.js")

const router = express.Router();

router.post('/upload', upload.array('image',5),(req,res) => {
    const files = req.files
    files.forEach(file=> {
        const fileName = file.filename; 
        const fileUrl = file.path; 

        console.log(fileName)
        console.log(fileUrl)
    })
    

    res.send("Hello from upload!");
});

router.post('/upload/avatar',upload.single('avatar'),(req,res) =>{
    const fileUrl = req.file.path;
    const fileName = req.file.filename;

    console.log(fileName)
    console.log(fileUrl)

    res.send("Hello from avatar")
})

router.post("/sign-up",registerUser);
router.post("/login",LoginUser);

module.exports= router;