const mongoose =require ("mongoose");
async function connectDb(){
    const connection=await mongoose.connect("mongodb+srv://kamalesh:8nsqF71zFcpDCKlB@cluster0.7hpx5pe.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
    console.log("Connected sucessfully");
}
module.exports=connectDb