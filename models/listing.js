const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const Review=require("./review.js");
const { required } = require("joi");
const listingSchema=new Schema({
    title:{
       type: String,
       required:true,
    },
    description:String,
    image:{
        filename:{
            type:String,
            default:"listingimage",
        },
        url:{
             type:String,
            //  default:"https://images.unsplash.com/photo-1754172111686-89a5782b18c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDR8RnpvM3p1T0hONnd8fGVufDB8fHx8fA%3D%3D",
            // default:"https://cdn.getyourguide.com/image/format=auto,fit=contain,gravity=auto,quality=60,width=1440,height=650,dpr=2/tour_img/e428ade42832399626f27917caea556c4fc71096c8cd27d7f31a8716e04af182.jpg"
             set: (v) => 
                    v === ""?"https://images.unsplash.com/photo-1754172111686-89a5782b18c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDR8RnpvM3p1T0hONnd8fGVufDB8fHx8fA%3D%3D":v,
                
        },
    },
    price:{
        type:Number,
        //  required:true,
    },     
    location:{
       type: String,
        // required:true,
    },
    country:{
       type: String,
    //    required:true,
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
    geometry:{
        type:{
            type:String,
            enum:["Point"],
            required:true,
        },
        coordinates:{
            type:[Number],
            required:true,
        }
    }
});


listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in: listing.reviews}})
    }
 
})

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;