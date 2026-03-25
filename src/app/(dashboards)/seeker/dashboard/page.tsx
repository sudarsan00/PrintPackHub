import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import InteractionResponseClient from "./InteractionResponseClient";

export default async function SeekerDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "JOB_SEEKER") {
        redirect("/login");
    }

    const profile = await prisma.jobSeekerProfile.findUnique({
        where: { userId: session.user.id },
        include: {
            interactions: {
                include: {
                    company: true,
                    job: true
                },
                orderBy: { updatedAt: "desc" }
            }
        }
    });

    if (!profile) return <div>Profile not found. Please ensure you have a job seeker profile.</div>;

    return (
        <div className="container mx-auto p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Welcome, {profile.fullName}</h1>
                <Link href="/seeker/profile">
                    <Button variant="outline">Edit Profile</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-6 bg-card border rounded-lg shadow-sm">
                    <h3 className="font-semibold text-lg text-muted-foreground">Active Interactions</h3>
                    <p className="text-4xl font-bold mt-2">{profile.interactions?.length || 0}</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Company Interactions</h2>
            {!profile.interactions || profile.interactions.length === 0 ? (
                <p className="text-muted-foreground">No companies have initiated contact with you yet.</p>
            ) : (
                <div className="space-y-4">
                    {profile.interactions.map((interaction: any) => (
                        <div key={interaction.id} className="p-4 border rounded-lg shadow-sm flex flex-col bg-card">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full mb-3">
                                <div>
                                    <h4 className="font-semibold text-lg">{interaction.company.companyName}</h4>
                                    <p className="text-muted-foreground">{interaction.job ? `For: ${interaction.job.title}` : "General Interest"}</p>
                                </div>
                                <div className="text-right flex flex-col md:flex-row items-start md:items-center gap-3 mt-3 md:mt-0">
                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {interaction.status.replace("_", " ")}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {new Date(interaction.updatedAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>

                            {(interaction.proposedDate || interaction.notes) && (
                                <div className="mb-4 p-3 bg-slate-50 border rounded-md text-sm">
                                    {interaction.proposedDate && (
                                        <p className="mb-1">
                                            <span className="font-semibold">Proposed Interview Time:</span>{" "}
                                            {new Date(interaction.proposedDate).toLocaleString()}
                                        </p>
                                    )}
                                    {interaction.notes && (
                                        <p className="text-muted-foreground italic">
                                            &quot;{interaction.notes}&quot;
                                        </p>
                                    )}
                                </div>
                            )}

                            <InteractionResponseClient
                                interactionId={interaction.id}
                                currentStatus={interaction.status}
                                proposedDate={interaction.proposedDate}
                                notes={interaction.notes}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
