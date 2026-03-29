import NextAuth, { NextAuthOptions } from "next-auth";
import { cookies } from "next/headers";
import { PrismaAdapter } from "@auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import AzureADProvider from "next-auth/providers/azure-ad";
import LinkedInProvider from "next-auth/providers/linkedin";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Adapter } from "next-auth/adapters";

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma) as Adapter,
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        AzureADProvider({
            clientId: process.env.AZURE_AD_CLIENT_ID || "",
            clientSecret: process.env.AZURE_AD_CLIENT_SECRET || "",
            tenantId: process.env.AZURE_AD_TENANT_ID || "",
        }),
        LinkedInProvider({
            clientId: process.env.LINKEDIN_CLIENT_ID || "",
            clientSecret: process.env.LINKEDIN_CLIENT_SECRET || "",
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Missing credentials");
                }

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email },
                });

                if (!user) {
                    throw new Error("Invalid credentials or user not found");
                }

                if (!user.passwordHash) {
                    throw new Error("Account registered via OAuth. Please sign in with the relevant provider.");
                }

                const isValid = await bcrypt.compare(credentials.password, user.passwordHash);

                if (!isValid) {
                    throw new Error("Invalid password");
                }

                return {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            // Initial log in
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }

            // For OAuth, user role may not be immediately available on token, fetch if missing
            if (!token.role && token.email) {
                const dbUser = await prisma.user.findUnique({
                    where: { email: token.email }
                });
                if (dbUser) {
                    token.role = dbUser.role;
                    token.id = dbUser.id;
                }
            }
            return token;
        },
        async session({ session, token }: { session: any; token: any }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as string;
            }
            return session;
        },
    },
    events: {
        async createUser({ user }) {
            try {
                // Read the intended role from cookies (set by our registration pages before calling signIn)
                const cookieStore = await cookies();
                const intendedRole = cookieStore.get("intended_role")?.value || "JOB_SEEKER";

                // Update the NextAuth created user with the correct role
                await prisma.user.update({
                    where: { id: user.id },
                    data: { role: intendedRole }
                });

                if (intendedRole === "COMPANY") {
                    await prisma.companyProfile.create({
                        data: {
                            userId: user.id,
                            companyName: user.name || "My Company",
                            description: "New company on PrintPackHub",
                            industry: "Printing/Packaging",
                            location: "Update Location",
                            isApproved: false, // Wait for admin approval if required
                        }
                    });
                } else {
                    await prisma.jobSeekerProfile.create({
                        data: {
                            userId: user.id,
                            fullName: user.name || "Default Name",
                            skills: "Ready to work",
                            experience: 0,
                            location: "Update Location",
                        }
                    });
                }
            } catch (error) {
                console.error("Error routing user profile during OAuth signup:", error);
            }
        }
    },
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: "/login",
    },
    secret: process.env.NEXTAUTH_SECRET || "fallback_secret_for_dev_only",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
