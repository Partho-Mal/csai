// src/app/api/users/me/route.tsx

import { getDataFromToken } from "@/helpers/getDataFromToken";

import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connect } from "@/dbConfig/dbConfig";

connect();

export async function GET(){
    return NextResponse.json({
        message: "User found",
        data: {
            username: "Demo User",
            email: "demo@gmail.com",
            phoneNumber: "1234567890"
        }
    })
}


// export async function GET(request:NextRequest){

//     try {
//         const userId = await getDataFromToken(request);
//         const user = await User.findOne({_id: userId}).select("-password");
//         return NextResponse.json({
//             mesaaage: "User found",
//             data: user
//         })
//     } catch (error:any) {
//         return NextResponse.json({error: error.message}, {status: 400});
//     }

// }