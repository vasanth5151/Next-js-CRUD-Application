import connectmongoodb from "../../../../libs/mongoodb";
import Topic from "../../../../models/topic";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function PUT(request, {params}){
    try {
        const {id} = await params;
         if (!mongoose.Types.ObjectId.isValid(id)) {
                return NextResponse.json(
                    { error: "Invalid topic ID" },
                    { status: 400 }
                );
         }
        const {newtitle: title, newdescription: description} = await request.json();
        if (!title || !description) {
            return NextResponse.json(
                { error: "Title and description are required" },
                { status: 400 }
            );
        }
        await connectmongoodb();

        await Topic.findByIdAndUpdate(id,{title,description},{new: true})

        return NextResponse.json({message:"topic updated"}, {status: 200})
    } catch (error) {
        console.log(error);
        
    }
}

// get with id
export async function GET(request, { params }) {
  try {
    const { id } = await params;

    console.log("GET /api/topics/[id] called");
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid Topic ID" },
        { status: 400 }
      );
    }

    await connectmongoodb();
    const topic = await Topic.findById(id);

    if (!topic) {
      return NextResponse.json(
        { error: "Topic not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ topic }, { status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}