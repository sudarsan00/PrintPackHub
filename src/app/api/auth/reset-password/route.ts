import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export async function POST(request: Request) {
    try {
        const { token, newPassword } = await request.json();

        if (!token || !newPassword) {
            return NextResponse.json({ error: "Token and new password are required" }, { status: 400 });
        }

        // Hash token to compare with DB
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // Find user by valid unexpired token
        const user = await prisma.user.findUnique({
            where: {
                resetToken: hashedToken,
            },
        });

        if (!user || !user.resetTokenExpiry) {
            return NextResponse.json({ error: "Invalid or expired reset token" }, { status: 400 });
        }

        // Check expiry manually
        if (new Date() > user.resetTokenExpiry) {
            return NextResponse.json({ error: "Reset token has expired." }, { status: 400 });
        }

        // Hash new password
        const passwordHash = await bcrypt.hash(newPassword, 10);

        // Update user, clear tokens
        await prisma.user.update({
            where: { id: user.id },
            data: {
                passwordHash,
                resetToken: null,
                resetTokenExpiry: null,
            },
        });

        return NextResponse.json({ success: true, message: "Password has been successfully reset" }, { status: 200 });

    } catch (error) {
        console.error("Reset password error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
