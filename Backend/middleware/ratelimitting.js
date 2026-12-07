const reatelimit=require("express-rate-limit");
const limiter=reatelimit({
    windowsMs: 1*60*1000,
    limit: 5,
    message: {
        success:false,
        message:"To many request try after sometime"

    },
    standardHeader:"draft-8",
    legacyHeader:false
})

module.exports=limiter;