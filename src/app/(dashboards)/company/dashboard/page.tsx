import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CompanyDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "COMPANY") {
        redirect("/login");
    }

    const profile = await prisma.companyProfile.findUnique({
        where: { userId: session.user.id },
        include: {
            interactions: {
                include: {
                    jobSeeker: true,
                    job: true
                },
                orderBy: { updatedAt: "desc" }
            }
        }
    });

    if (!profile) return <div>Company profile not found. Please ensure your profile is set up.</div>;

    return (
        <div className="container mx-auto p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Company Dashboard</h1>
                    <p className="text-muted-foreground">{profile.companyName} Space</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Candidate Pipeline</h2>
            {!profile.interactions || profile.interactions.length === 0 ? (
                <p className="text-muted-foreground">You haven&apos;t interacted with any candidates yet. Go to Find Candidates to start shortlisting!</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {profile.interactions.map((interaction: any) => (
                        <div key={interaction.id} className="p-6 border rounded-lg shadow-sm bg-card hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-xl line-clamp-1">{interaction.jobSeeker?.fullName}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                                {interaction.jobSeeker?.location} • {interaction.jobSeeker?.experience} YOE
                            </p>
                            {interaction.job && (
                                <p className="text-xs text-slate-500 mb-3 line-clamp-1">
                                    For: {interaction.job.title}
                                </p>
                            )}
                            <div className="flex justify-between items-center border-t pt-4">
                                <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-800 rounded">
                                    {interaction.status.replace("_", " ")}
                                </span>
                                <Link href={`/candidates/profile/${interaction.jobSeekerId}`}>
                                    <Button variant="outline" size="sm">Manage</Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
