import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import crypto from "crypto";
import { sendPasswordResetEmail } from "@/lib/email";

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Return success even if user doesn't exist for security (avoid enumerating emails)
            return NextResponse.json({ success: true, message: "If an account exists, a reset link has been sent." }, { status: 200 });
        }

        // Generate a random token
        const resetToken = crypto.randomBytes(32).toString('hex');

        // Hash it before storing in db
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // Token expires in 30 minutes
        const tokenExpiry = new Date(Date.now() + 30 * 60 * 1000);

        await prisma.user.update({
            where: { email },
            data: {
                resetToken: hashedToken,
                resetTokenExpiry: tokenExpiry,
            },
        });

        // Determine base URL, useful if testing locally vs prod
        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
        const resetUrl = `${baseUrl}/reset-password?token=${resetToken}`;

        await sendPasswordResetEmail(email, resetUrl);

        return NextResponse.json({ success: true, message: "Reset link sent" }, { status: 200 });

    } catch (error) {
        console.error("Forgot password error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
