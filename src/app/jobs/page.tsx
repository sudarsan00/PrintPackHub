import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function JobsSearchPage(
    props: {
        searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    }
) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role === "JOB_SEEKER") {
        redirect("/seeker/dashboard");
    }

    const searchParams = await props.searchParams;
    const query = typeof searchParams.q === "string" ? searchParams.q : "";
    const loc = typeof searchParams.location === "string" ? searchParams.location : "";

    // Real DB Fetching logic via Prisma
    const where: Prisma.JobWhereInput = {
        isOpen: true,
        AND: [
            query ? {
                OR: [
                    { title: { contains: query } },
                    { skills: { contains: query } }
                ]
            } : {},
            loc ? { location: { contains: loc } } : {}
        ]
    };

    const jobs = await prisma.job.findMany({
        where,
        include: { company: true },
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-4xl font-extrabold tracking-tight mb-8">Find Your Next Print/Pack Job</h1>

            {/* Search Bar - Note: We are using a basic form GET submission for simplicity and SEO */}
            <form className="flex flex-col md:flex-row gap-4 mb-10 bg-card p-4 rounded-xl shadow-sm border">
                <div className="flex-1">
                    <Input
                        name="q"
                        placeholder="Job title, keyword, or skill (e.g. Offset Press)"
                        defaultValue={query}
                        className="w-full text-lg h-12"
                    />
                </div>
                <div className="flex-1">
                    <Input
                        name="location"
                        placeholder="City, state, or remote"
                        defaultValue={loc}
                        className="w-full text-lg h-12"
                    />
                </div>
                <Button type="submit" size="lg" className="h-12 px-8 text-md">Search Jobs</Button>
            </form>

            <div className="flex gap-8">
                {/* Filters Sidebar Prototype */}
                <aside className="hidden lg:block w-1/4 space-y-6">
                    <div>
                        <h3 className="font-semibold text-lg mb-3">Job Type</h3>
                        <div className="space-y-2 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> Full-time</label>
                            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> Part-time</label>
                            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> Contract</label>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-3">Experience Level</h3>
                        <div className="space-y-2 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> 0-2 Years</label>
                            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> 2-5 Years</label>
                            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> 5+ Years</label>
                        </div>
                    </div>
                </aside>

                {/* Job Listings Loop */}
                <main className="flex-1">
                    <div className="mb-4 text-sm font-medium text-muted-foreground">
                        Showing {jobs.length} jobs
                    </div>

                    {jobs.length === 0 ? (
                        <div className="text-center p-12 bg-muted/30 rounded-lg border border-dashed">
                            <h3 className="text-xl font-medium">No jobs found</h3>
                            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {jobs.map((job) => (
                                <Link key={job.id} href={`/jobs/${job.id}`} className="block">
                                    <Card className="hover:shadow-lg hover:border-primary/50 transition-all duration-300 group cursor-pointer overflow-hidden border-border/60">
                                        <CardContent className="p-6">
                                            <div className="flex justify-between items-start gap-4">
                                                <div>
                                                    <h2 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{job.title}</h2>
                                                    <div className="text-muted-foreground font-medium mb-3">
                                                        {job.company.companyName} • {job.location}
                                                    </div>

                                                    <div className="flex flex-wrap gap-2 mb-4">
                                                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">{job.jobType}</Badge>
                                                        <Badge variant="secondary" className="bg-green-50 text-green-700 hover:bg-green-100">{job.experienceLevel} exp</Badge>
                                                        {job.salary && <Badge variant="outline">{job.salary}</Badge>}
                                                    </div>

                                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                                        {job.description}
                                                    </p>
                                                </div>
                                                <div className="shrink-0">
                                                    <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-all">View Details</Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
