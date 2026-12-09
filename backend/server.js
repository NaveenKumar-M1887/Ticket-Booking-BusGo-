const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoute")
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const limiter= require("./middleware/ratelimitmiddleware");
const app = express()
const allowedorigin=[
    "http://localhost:5173",
    "https://ticket-booking-bus-go.vercel.app"
]
const corsOperaton={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigin.includes(origin)){
            callback(null,true);
        }else{
            callback(new Error("Not allowed by cors"))
        }
    },
    methods:["GET","POST","PUT","DELETE","PATCH"],
allowedHeaders:["Content-type","Authorization"]

}

app.use(cors(corsOperaton))
app.use(express.json())
app.use(limiter)
app.use("/api/users", authRoutes);
app.use("/api/users", limiter, userRoutes);

app.use(errormiddleware);
const startServer = async () => {
    try {
        await connectDB();

        app.listen(5002, "0.0.0.0", () => {
            console.log("Server is running on port 5002");
        });

    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

startServer();