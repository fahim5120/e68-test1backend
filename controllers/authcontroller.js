const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/usermodel")
require("dotenv").config()


exports.createuser = async (req, res) => {
      try {
        const { firstname, lastname, email, username, password, usertype } = req.body
        const hashedpassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            firstname, lastname, email, username, password: hashedpassword, usertype
        })
        await newUser.save()
        return res.status(200).json({
            message: "user registered successfully",
            userInfo: newUser
        })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

//login
exports.loginUser=async(req,res)=>{
    try {
        const {email,username,password}=req.body
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        const ismatch=await bcrypt.compare(password,user.password)//nammal ippo type chaith kodukkunna passwordum databasil ulla hash chaitha passwordum campare cheyyum
   if(!ismatch){
    return res.status(400).json({message:"invalid password"})
   }
   const token=jwt.sign({
    id:user.id,
    username:user.username,
    usertype:user.usertype
    },process.env.secretkey)
//usernte information
    const safeUser={
        id:user._id,
      
        email:user.email, 
        usertype:user.usertype
    }

    res.cookie("token",token)
    //evide cookies nte agath veennel vekkam but nammal vekkunnnilla...reactil credentoial true enna key word use aakiyitt
  return res.status(200).json({message:"login successfull",
                            token,
                            user:safeUser//enkil matramme frond entil reseive cheyyumbol(response display cheyyumbol) login cheytha user nte information nammalkk aade kittugayullu..
   }) 
} catch (error) {
         return res.status(500).json({ message: error.message })
    }
}


//get profile


exports.getProfile = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "not authenticated" })
  }

  const { id, username, email, usertype } = req.user

  return res.status(200).json({
    message: "success",
    user: { id, username, usertype }
  })
}



//admin
exports.admindashboard=(req,res)=>{
    res.json({message:`welcome Admin ,${req.user.username}-----i am a ${req.user.usertype}`})
}
//common
exports.commondashboard=(req,res)=>{
    res.json({message:`welcome User ,${req.user.username}-----iam a ${req.user.usertype}`})
}
//student
exports.studentdashboard=(req,res)=>{
    res.json({message:`welcome student ,${req.user.username}-----i am a ${req.user.usertype}`})
}

//logout
exports.logoutuser=(req,res)=>{
     res.clearCookie("token");
     console.log(res.cookie.token);
     res.status(200).json({message:"logged out successfully"})
     
}

