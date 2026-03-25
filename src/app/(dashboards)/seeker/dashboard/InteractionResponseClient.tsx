"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";

export default function InteractionResponseClient({
    interactionId,
    currentStatus,
    proposedDate,
    notes
}: {
    interactionId: string;
    currentStatus: string;
    proposedDate: string | null;
    notes: string | null;
}) {
    const router = useRouter();
    const [isUpdating, setIsUpdating] = useState(false);
    const [rescheduleNotes, setRescheduleNotes] = useState("");
    const [showRescheduleForm, setShowRescheduleForm] = useState(false);

    const handleResponse = async (status: string) => {
        setIsUpdating(true);
        try {
            const payload: any = { status };
            if (status === "RESCHEDULE_PENDING") {
                payload.notes = rescheduleNotes ? `Reschedule Request: ${rescheduleNotes}` : "Reschedule Requested";
            }

            const res = await fetch(`/api/interactions/${interactionId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast.success(`Interaction updated to ${status.replace("_", " ")}`);
                router.refresh();
                setShowRescheduleForm(false);
            } else {
                toast.error("Failed to update interaction");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setIsUpdating(false);
        }
    };

    if (currentStatus !== "INTERVIEW_REQUESTED") {
        return null;
    }

    return (
        <div className="mt-4 p-4 bg-blue-50/50 border border-blue-100 rounded-lg animate-in fade-in">
            <h5 className="font-semibold text-blue-900 mb-4 text-center border-b pb-2 border-blue-200">Action Required: Respond to Interview Request</h5>

            {!showRescheduleForm ? (
                <div className="flex flex-wrap gap-2 mt-4">
                    <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleResponse("INTERVIEW_SCHEDULED")}
                        disabled={isUpdating}
                    >
                        Accept
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowRescheduleForm(true)}
                        disabled={isUpdating}
                    >
                        Request Reschedule
                    </Button>
                    <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleResponse("REJECTED")}
                        disabled={isUpdating}
                    >
                        Reject
                    </Button>
                </div>
            ) : (
                <div className="mt-4 space-y-3">
                    <Textarea
                        placeholder="Please provide a reason or suggest alternative times..."
                        value={rescheduleNotes}
                        onChange={(e) => setRescheduleNotes(e.target.value)}
                        className="text-sm min-h-[80px]"
                    />
                    <div className="flex gap-2">
                        <Button
                            size="sm"
                            onClick={() => handleResponse("RESCHEDULE_PENDING")}
                            disabled={isUpdating}
                        >
                            Send Reschedule Request
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setShowRescheduleForm(false)}
                            disabled={isUpdating}
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
