const User = require("../models/user")
const bcrypt = require("bcrypt")
const JWT = require("jsonwebtoken")
//registerUser() : New user register pannum.
const registerUser = async (req, res) => {
    try {
        const { username, email, password, age } = req.body;

        //if (!username || !email || !password || age === undefined) {
          //  return res.status(400).json({
            //    success: false,
              //  message: "All fields are Required"
            //});
        //}

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                exist: true,
                message: "User already exists",
                data: email
            });
        }

        const hashedpassword = await bcrypt.hash(password, 14);

        const data = new User({
            username,
            email,
            password: hashedpassword,
            age
        });

        await data.save();

        return res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                username: data.username,
                email: data.email,
                age: data.age
            }
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                data: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error.message
        });
    }
};
const loginuser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No user found"
            });
        }
        const validpassword = await bcrypt.compare(
            password,user.password
        )
        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }
        const token = JWT.sign({
            id : user._id,
            role:user.role
        },
        process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        }   
     )
     console.log(token)
       return res.status(200).json({
    success: true,
    message: "Login success",
    token: token,
    user: {
        id: user._id,
        username: user.username,
        email: user.email,
        age: user.age,
        role: user.role
    }
});

    } catch (error) {
    return res.status(500).json({
        success: false,
        message: "Login failed",
        data: error.message
    });
}
}
module.exports = { registerUser, loginuser};