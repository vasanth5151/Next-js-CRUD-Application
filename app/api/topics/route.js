import connectmongoodb from "../../../libs/mongoodb";
import Topic from "../../../models/topic";
import { NextResponse as Response } from "next/server";

// Create a new topic
export async function POST(request){
    try {
        const {title, description} = await request.json();
        await connectmongoodb();
        await Topic.create({title, description});
        return Response.json({message:"Topic created successfully"}, {status: 201});    

    } catch (error) {
        console.log("error in creating topic", error);
           
    }
}

// Get all topics
export async function GET(){
    try {
        await connectmongoodb();
        const alltopics = await Topic.find().sort({createdAt:-1});
        return Response.json({alltopics}, {status:200});
     
    } catch (error) {
         console.log("error in fetch topic", error);
        
    }

}

// Delete a topic by ID
export async function DELETE(request){
    try {
        const id = request.nextUrl.searchParams.get("id");
        await connectmongoodb();
        await Topic.findByIdAndDelete(id);
        return Response.json({message:"sucessfully deleted"},{status:200})
        
    } catch (error) {
         console.log("error in delete topic", error);
        
    }
}
