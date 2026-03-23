import { mockCandidates } from "@/lib/mockData";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CandidateProfilePage({ params }: { params: { id: string } }) {
    const { id } = await params;

    // In our mock setup, the candidate ID might actually be the profile ID
    const candidate = mockCandidates.find(c => c.id === id);

    if (!candidate) {
        notFound();
    }

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-4xl">
            <Link href="/candidates" className="text-sm text-primary hover:underline mb-8 block">
                ← Back to Candidate Search
            </Link>

            <div className="bg-card rounded-xl border p-8 shadow-sm mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-4xl border-2 border-primary/20">
                            {candidate.fullName.charAt(0)}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{candidate.fullName}</h1>
                            <p className="text-xl text-muted-foreground">{candidate.location}</p>
                        </div>
                    </div>
                    <Button size="lg" className="px-8">Contact Candidate</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <div className="p-4 bg-muted/30 rounded-lg border">
                        <span className="text-sm text-muted-foreground block mb-1">Experience</span>
                        <span className="text-lg font-bold">{candidate.experience} Years</span>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg border">
                        <span className="text-sm text-muted-foreground block mb-1">Current Location</span>
                        <span className="text-lg font-bold">{candidate.location}</span>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg border">
                        <span className="text-sm text-muted-foreground block mb-1">Portfolio/Resume</span>
                        <span className="text-lg font-bold">{candidate.resumeUrl ? "Available" : "Not Provided"}</span>
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4 border-b pb-2">Professional Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {candidate.skills.map((skill, i) => (
                                <Badge key={i} variant="secondary" className="text-sm px-3 py-1 bg-primary/5 text-primary border-primary/10">
                                    {skill.trim()}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4 border-b pb-2">Background Summary</h3>
                        <p className="text-slate-700 leading-relaxed italic">
                            "Skilled professional with {candidate.experience} years of experience in the printing and packaging industry, specialized in {candidate.skills.slice(0, 2).join(" and ")}."
                        </p>
                    </div>
                </div>
            </div>

            {candidate.resumeUrl && (
                <div className="bg-slate-50 rounded-xl border p-8 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold mb-1">Candidate Resume</h3>
                        <p className="text-sm text-muted-foreground">Download the full CV to view detailed work history.</p>
                    </div>
                    <Button variant="outline">Download PDF</Button>
                </div>
            )}
        </div>
    );
}
