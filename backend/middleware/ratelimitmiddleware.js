const ratelimit=require("express-rate-limit");
const limiter=ratelimit({
    windowMs:15*60*1000,
    limit:20,
    message:{
        success:false,
        message:"too many request try again later"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})
module.exports=limiter;