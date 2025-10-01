const mongoose=require("mongoose");
const Initdata=require("./data.js");
const Listing=require("../models/listing.js");
const data = require("./data.js");

//connection establish
const mongo_url='mongodb://127.0.0.1:27017/wanderlust';
main().then(()=>{
    console.log("connected to db");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(mongo_url);
};

const initDB=async()=>{
   await Listing.deleteMany({});
   Initdata.data=Initdata.data.map((obj)=>({...obj,owner:"68d1a7644274d44324968954"}));
   await Listing.insertMany(Initdata.data);
   console.log("data was initilized");
//    console.log(data);
};
initDB();