import { connectDB } from "@/lib/db";
import users from "@/models/userModels";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

// export register function:POST

export async function POST(req:NextRequest) {
    try{
        await connectDB()
        const {name,email,password} = await req.json()
        const existingUser = await users.findOne({email})
        if(existingUser){
            return NextResponse.json({message: "user already exist", data: {}},{status:409})
        }else{
    const encryptPassword = await bcrypt.hash(password,10)
    const newUser = await users.create({
        name,email,password:encryptPassword
    })
      return NextResponse.json({message: "user Registered",data:newUser},{status:409})
}
}catch(err){
    console.log(err);
    return NextResponse.json({message: "Something went Wrong !!!",data:{}},{status:500})

}
}