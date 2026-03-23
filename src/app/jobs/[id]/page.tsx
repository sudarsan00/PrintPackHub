import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import ApplyButton from "./ApplyButton";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function JobDetailsPage({ params }: { params: { id: string } }) {
    const { id } = await params;

    const job = await prisma.job.findUnique({
        where: { id },
        include: { company: true }
    });

    if (!job) {
        notFound();
    }

    const session = await getServerSession(authOptions);
    let hasApplied = false;

    if (session?.user?.role === "JOB_SEEKER") {
        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: session.user.id }
        });

        if (profile) {
            const application = await prisma.application.findUnique({
                where: {
                    jobId_jobSeekerId: {
                        jobId: id,
                        jobSeekerId: profile.id
                    }
                }
            });
            if (application) hasApplied = true;
        }
    }

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-4xl">
            <div className="bg-card rounded-xl border p-8 shadow-sm mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
                        <p className="text-xl text-muted-foreground">{job.company.companyName}</p>
                    </div>

                    <ApplyButton
                        jobId={job.id}
                        isSeeker={session?.user?.role === "JOB_SEEKER"}
                        initialHasApplied={hasApplied}
                    />
                </div>

                <div className="flex flex-wrap gap-3 mb-8">
                    <Badge variant="secondary" className="text-base px-3 py-1">{job.location}</Badge>
                    <Badge variant="outline" className="text-base px-3 py-1">{job.jobType}</Badge>
                    <Badge variant="outline" className="text-base px-3 py-1 text-green-700 bg-green-50">{job.salary || "Salary Undisclosed"}</Badge>
                    <Badge variant="outline" className="text-base px-3 py-1">{job.experienceLevel} exp</Badge>
                    <Badge variant="secondary" className="text-base px-3 py-1 bg-blue-50 text-blue-700">Posted {formatDistanceToNow(job.createdAt)} ago</Badge>
                </div>

                <div className="prose max-w-none">
                    <h3 className="text-xl font-semibold mb-4">Job Description</h3>
                    <p className="whitespace-pre-wrap text-slate-700 leading-relaxed mb-8">{job.description}</p>

                    <h3 className="text-xl font-semibold mb-4">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {job.skills.split(",").map((skill: string, i: number) => (
                            <Badge key={i} variant="secondary" className="font-normal">{skill.trim()}</Badge>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-slate-50 rounded-xl border p-8">
                <h3 className="text-xl font-semibold mb-4">About {job.company.companyName}</h3>
                <p className="text-slate-600 mb-4">A leading organization in the printing and packaging sectors, offering tremendous growth dynamics.</p>
                <div className="text-sm font-medium text-slate-500">Industry: {job.industry}</div>
            </div>
        </div>
    );
}
