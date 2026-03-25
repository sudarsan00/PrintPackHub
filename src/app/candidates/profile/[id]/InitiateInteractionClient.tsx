"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function InitiateInteractionClient({
    candidateId,
    companyId,
    jobs
}: {
    candidateId: string;
    companyId: string;
    jobs: any[]; // Assuming passing job data
}) {
    const router = useRouter();
    const [actionType, setActionType] = useState("SHORTLISTED");
    const [jobId, setJobId] = useState("");
    const [date, setDate] = useState("");
    const [notes, setNotes] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload = {
                jobSeekerId: candidateId,
                companyId,
                jobId: jobId || undefined, // undefined if general
                status: actionType,
                proposedDate: date ? new Date(date).toISOString() : undefined,
                notes
            };

            const res = await fetch("/api/interactions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast.success("Interaction initiated successfully!");
                router.refresh();
            } else {
                const data = await res.json();
                toast.error(data.error || "Failed to initiate interaction");
            }
        } catch (error) {
            toast.error("An unexpected error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="actionType">Action</Label>
                    <Select value={actionType} onValueChange={(val) => setActionType(val || "SHORTLISTED")} required>
                        <SelectTrigger id="actionType">
                            <SelectValue placeholder="Select Action" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="SHORTLISTED">Shortlist (Save for later)</SelectItem>
                            <SelectItem value="INTERVIEW_REQUESTED">Request Interview</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="jobId">Link to Job (Optional)</Label>
                    <Select value={jobId} onValueChange={(val) => setJobId(val || "")}>
                        <SelectTrigger id="jobId">
                            <SelectValue placeholder="General Inquiry (No specific job)" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="GENERAL">-- General Inquiry --</SelectItem>
                            {jobs.map(job => (
                                <SelectItem key={job.id} value={job.id}>{job.title}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {actionType === "INTERVIEW_REQUESTED" && (
                <div className="space-y-4 animate-in fade-in zoom-in slide-in-from-top-4 duration-300 bg-slate-50 p-4 border rounded-lg">
                    <div className="space-y-2">
                        <Label htmlFor="date">Proposed Date & Time</Label>
                        <Input
                            id="date"
                            type="datetime-local"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notes">Interview Details / Instructions</Label>
                        <Textarea
                            id="notes"
                            placeholder="e.g. Virtual Google Meet link, or on-site instructions..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="min-h-[100px]"
                        />
                    </div>
                </div>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : "Submit"}
            </Button>
        </form>
    );
}
