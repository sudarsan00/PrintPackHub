import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendPasswordResetEmail = async (email: string, resetUrl: string) => {
    // For development without SMTP setup, just log it out.
    if (!process.env.SMTP_HOST) {
        console.log("=========================================");
        console.log("PASSWORD RESET EMAIL MOCK");
        console.log(`To: ${email}`);
        console.log(`Reset URL: ${resetUrl}`);
        console.log("=========================================");
        return;
    }

    try {
        const info = await transporter.sendMail({
            from: `"PrintPackHub Support" <${process.env.SMTP_FROM || 'noreply@printpackhub.com'}>`,
            to: email,
            subject: 'Reset your password - PrintPackHub',
            html: `
                <div style="font-family: Arial, sans-serif; max-w: 600px; margin: 0 auto;">
                    <h2>Password Reset Request</h2>
                    <p>We received a request to reset your password. If you didn't make this request, you can safely ignore this email.</p>
                    <p>Click the button below to set a new password. The link will expire in 30 minutes.</p>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="${resetUrl}" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Reset Password</a>
                    </div>
                    <p>Or copy and paste this link into your browser:</p>
                    <p style="word-break: break-all; color: #6b7280; font-size: 14px;">${resetUrl}</p>
                </div>
            `,
        });
        console.log("Message sent: %s", info.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
        throw new Error("Failed to send reset email");
    }
};
