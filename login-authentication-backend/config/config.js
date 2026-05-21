const mongoose =require('mongoose')

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('connect database')
}).catch((err)=>{
    console.log("err: database ", err);
})