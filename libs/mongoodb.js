import mongoose from "mongoose";

const connectmongoodb = async () =>{
    try{
        await mongoose.connect(process.env.MONGOODB_URI)
        console.log("db connect sucessful");
        

    }catch(error){
        console.log("Mongodb connection failed", error);
    }
}

export default connectmongoodb;