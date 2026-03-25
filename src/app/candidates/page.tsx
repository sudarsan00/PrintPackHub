import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function CandidatesSearchPage(
    props: {
        searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    }
) {
    const searchParams = await props.searchParams;
    const query = typeof searchParams.q === "string" ? searchParams.q : "";
    const loc = typeof searchParams.location === "string" ? searchParams.location : "";

    // Normalize experience filter
    const expParam = searchParams.exp;
    const selectedExps = typeof expParam === "string" ? [expParam] : Array.isArray(expParam) ? expParam : [];

    // Experience Level Filter logic for Prisma
    let expWhere: Prisma.JobSeekerProfileWhereInput = {};
    if (selectedExps.length === 1) {
        if (selectedExps[0] === "entry") expWhere = { experience: { lte: 2 } };
        else if (selectedExps[0] === "mid-senior") expWhere = { experience: { gt: 2 } };
    }

    const where: Prisma.JobSeekerProfileWhereInput = {
        isHired: false,
        AND: [
            expWhere,
            query ? {
                OR: [
                    { fullName: { contains: query } },
                    { skills: { contains: query } }
                ]
            } : {},
            loc ? { location: { contains: loc } } : {}
        ]
    };

    const candidates = await prisma.jobSeekerProfile.findMany({
        where,
        orderBy: { experience: "desc" }
    });

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-4xl font-extrabold tracking-tight mb-8">Discover Top Printing & Packaging Talent</h1>

            <form action="/candidates" method="GET">
                <div className="flex flex-col md:flex-row gap-4 mb-10 bg-card p-4 rounded-xl shadow-sm border">
                    <div className="flex-1">
                        <Input
                            name="q"
                            placeholder="Candidate name or skill (e.g. Pre-press, Flexography)"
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
                    <Button type="submit" size="lg" className="h-12 px-8 text-md border">Search Talent</Button>
                </div>

                <div className="flex gap-8">
                    <aside className="hidden lg:block w-1/4 space-y-6">
                        <div className="p-5 bg-card rounded-xl border shadow-sm">
                            <h3 className="font-semibold text-lg mb-4">Experience Required</h3>
                            <div className="space-y-3 text-sm">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        name="exp"
                                        value="entry"
                                        defaultChecked={selectedExps.includes("entry")}
                                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <span className="group-hover:text-primary transition-colors">Entry Level</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        name="exp"
                                        value="mid-senior"
                                        defaultChecked={selectedExps.includes("mid-senior")}
                                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <span className="group-hover:text-primary transition-colors">Mid-Senior Level</span>
                                </label>
                            </div>
                            <Button type="submit" variant="outline" size="sm" className="mt-6 w-full text-xs">
                                Apply Filters
                            </Button>
                        </div>
                    </aside>

                    <main className="flex-1">
                        <div className="mb-4 text-sm font-medium text-muted-foreground flex justify-between items-center">
                            <span>Showing {candidates.length} candidates</span>
                            {selectedExps.length > 0 && (
                                <Link href="/candidates" className="text-primary hover:underline text-xs">
                                    Clear all filters
                                </Link>
                            )}
                        </div>

                        {candidates.length === 0 ? (
                            <div className="text-center p-12 bg-muted/30 rounded-lg border border-dashed">
                                <h3 className="text-xl font-medium">No candidates found</h3>
                                <p className="text-muted-foreground mt-2">Try adjusting your filters or search terms.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2">
                                {candidates.map((candidate) => (
                                    <Card key={candidate.id} className="hover:shadow-md transition-shadow">
                                        <CardContent className="p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-xl">
                                                        {candidate.fullName.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h2 className="text-xl font-bold">{candidate.fullName}</h2>
                                                        <p className="text-sm font-medium text-muted-foreground">{candidate.location}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mb-4">
                                                <span className="text-sm font-medium">Experience: </span>
                                                <span className="text-sm text-muted-foreground">{candidate.experience} Years</span>
                                            </div>

                                            <div className="space-y-1">
                                                <span className="text-sm font-medium block">Top Skills:</span>
                                                <div className="flex flex-wrap gap-1">
                                                    {candidate.skills.split(",").map((skill: string, index: number) => (
                                                        <Badge key={index} variant="secondary" className="text-xs font-normal">
                                                            {skill.trim()}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="mt-6">
                                                <Link href={`/candidates/profile/${candidate.id}`}>
                                                    <Button variant="outline" className="w-full">View Full Profile</Button>
                                                </Link>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </form>
        </div>
    );
}
