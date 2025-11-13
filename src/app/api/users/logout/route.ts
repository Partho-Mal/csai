// src/app/api/users/logout/route.ts

import { NextResponse } from "next/server";


export async function GET() {
    try {
        const response = NextResponse.json(
            {
                message: "Logout successful",
                success: true,
            }
        )
            // Clear token cookie
    // response.cookies.set("token", "", {
    //     httpOnly: true,
    //     expires: new Date(0), // Expire immediately
    //     path: "/",
    //   });
    response.cookies.set("token", "", {
        httpOnly: true,
        expires: new Date(0),
        path: "/",
    });
        return response;
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
        
    }
