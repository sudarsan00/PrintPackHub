"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ManageInteractionClient({
    interaction
}: {
    interaction: {
        id: string;
        status: string;
        proposedDate: string | null;
        notes: string | null;
    }
}) {
    const router = useRouter();
    const [actionType, setActionType] = useState(interaction.status);
    const [date, setDate] = useState(interaction.proposedDate ? new Date(interaction.proposedDate).toISOString().slice(0, 16) : "");
    const [notes, setNotes] = useState(interaction.notes || "");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Calculate if we need to send notes/date based on status.
        // If it's INTERVIEW_REQUESTED, we must have a date.
        // If it's SELECTED, REJECTED, etc, date isn't strictly necessary but notes might be.
        const payload: any = { status: actionType };
        if (actionType === "INTERVIEW_REQUESTED") {
            payload.proposedDate = date ? new Date(date).toISOString() : undefined;
            payload.notes = notes;
        } else {
            payload.notes = notes;
        }

        try {
            const res = await fetch(`/api/interactions/${interaction.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast.success("Interaction status updated successfully!");
                router.refresh();
            } else {
                const data = await res.json();
                toast.error(data.error || "Failed to update interaction");
            }
        } catch (error) {
            toast.error("An unexpected error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 text-blue-900 p-4 rounded-lg">
                <p>Current Status: <span className="font-bold">{interaction.status.replace("_", " ")}</span></p>
                {interaction.proposedDate && (
                    <p className="text-sm mt-1">Proposed Date: {new Date(interaction.proposedDate).toLocaleString()}</p>
                )}
            </div>

            <div className="space-y-4 max-w-xl">
                <div className="space-y-2">
                    <Label htmlFor="actionType">Update Status To</Label>
                    <Select value={actionType} onValueChange={(val) => setActionType(val || interaction.status)} required>
                        <SelectTrigger id="actionType">
                            <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="SHORTLISTED">Shortlisted</SelectItem>
                            <SelectItem value="INTERVIEW_REQUESTED">Request Interview</SelectItem>
                            <SelectItem value="INTERVIEW_SCHEDULED">Interview Scheduled</SelectItem>
                            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                            <SelectItem value="SELECTED">Selected (Hire)</SelectItem>
                            <SelectItem value="REJECTED">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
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

                {actionType !== "INTERVIEW_REQUESTED" && (
                    <div className="space-y-2">
                        <Label htmlFor="notes_generic">Notes (Optional)</Label>
                        <Textarea
                            id="notes_generic"
                            placeholder="Internal notes or feedback..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="min-h-[80px]"
                        />
                    </div>
                )}
            </div>

            <Button type="submit" size="lg" className="w-full max-w-xl" disabled={isSubmitting || actionType === interaction.status}>
                {isSubmitting ? "Processing..." : "Update Interaction"}
            </Button>
        </form>
    );
}
