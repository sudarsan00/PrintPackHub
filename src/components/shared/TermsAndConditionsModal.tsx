"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, ShieldCheck, UserCheck, AlertCircle, Eye, Info, RefreshCw } from "lucide-react";
import React from "react";

export function TermsAndConditionsModal({ children }: { children: React.ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-3xl h-[85vh] flex flex-col p-0 overflow-hidden border-none shadow-2xl min-h-0 gap-0 focus:outline-none">
                <div className="bg-linear-to-r from-slate-900 to-slate-800 p-6 flex-none">
                    <DialogHeader>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-blue-500/20 p-2 rounded-lg">
                                <FileText className="h-6 w-6 text-blue-400" />
                            </div>
                            <DialogTitle className="text-2xl font-bold text-white">Terms of Service</DialogTitle>
                        </div>
                        <DialogDescription className="text-slate-300 text-base">
                            Last updated: March 2026. Please review our service guidelines for PrintPackHub.
                        </DialogDescription>
                    </DialogHeader>
                </div>

                <div className="bg-white flex-1 min-h-0 flex flex-col overflow-hidden">
                    <ScrollArea className="h-full w-full">
                        <div className="p-8 space-y-8 max-w-2xl mx-auto">
                            <section className="space-y-3">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                                    <h3 className="font-bold text-lg">1. Acceptance of Terms</h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed">
                                    By accessing and using <span className="font-semibold text-slate-900">PrintPackHub</span> (the "Platform"), you agree to comply with and be bound by these Terms and Conditions. This agreement forms a binding legal contract between you and PrintPackHub regarding your use of our specialized job matching services.
                                </p>
                            </section>

                            <section className="space-y-3">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <UserCheck className="h-5 w-5 text-blue-600" />
                                    <h3 className="font-bold text-lg">2. User Accounts & Responsibilities</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                        <p className="text-sm font-bold text-slate-900 mb-1 uppercase tracking-wider">For Job Seekers</p>
                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            You agree to provide accurate and truthful information regarding your professional experience, skills, and certifications. Misrepresentation of qualifications is grounds for immediate account termination.
                                        </p>
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                        <p className="text-sm font-bold text-slate-900 mb-1 uppercase tracking-wider">For Employers</p>
                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            You must represent a legitimate business entity. You are responsible for ensuring job descriptions comply with non-discrimination laws and local labor regulations.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <section className="space-y-3">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <AlertCircle className="h-5 w-5 text-red-500" />
                                    <h3 className="font-bold text-lg">3. Prohibited Conduct</h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed">Users are strictly prohibited from:</p>
                                <ul className="grid grid-cols-1 gap-2">
                                    {[
                                        "Automated scraping or harvesting of profile data.",
                                        "Posting fraudulent job opportunities or 'get-rich-quick' schemes.",
                                        "Circumventing the Platform's intended messaging or recruitment flow.",
                                        "Uploading malicious code, viruses, or disruptive malware."
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-3 text-slate-600 text-sm items-start">
                                            <div className="h-5 w-5 shrink-0 flex items-center justify-center rounded-full bg-red-100 text-red-600 text-[10px] font-bold">
                                                {i + 1}
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section className="space-y-3">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <Eye className="h-5 w-5 text-blue-600" />
                                    <h3 className="font-bold text-lg">4. Data Transparency</h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed">
                                    By building a profile, you acknowledge that your professional data (resumes, skills, work history) will be visible to registered Employers searching for talent in the Printing & Packaging industry. We prioritize your data safety but encourage you not to post sensitive private information.
                                </p>
                            </section>

                            <section className="space-y-3">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <Info className="h-5 w-5 text-blue-600" />
                                    <h3 className="font-bold text-lg">5. Limitation of Liability</h3>
                                </div>
                                <p className="text-slate-600 text-sm italic leading-relaxed bg-amber-50 p-4 rounded-lg border border-amber-100 uppercase tracking-tight">
                                    PrintPackHub acts as a venue for connection and is not an agent, employer, or legal party to any recruitment outcome. We make no guarantees regarding the accuracy of third-party listings or the specific outcome of any job application.
                                </p>
                            </section>

                            <section className="space-y-3 pb-8">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <RefreshCw className="h-5 w-5 text-blue-600" />
                                    <h3 className="font-bold text-lg">6. Policy Updates</h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-sm">
                                    We reserve the right to modify these terms at any time. Continued use of the platform after updates constitutes acceptance of the revised legal guidelines.
                                </p>
                            </section>
                        </div>
                    </ScrollArea>
                </div>

                <div className="bg-slate-50 p-6 flex justify-end border-t border-slate-200">
                    <button
                        onClick={() => document.body.click()}
                        className="px-6 py-2 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-all text-sm shadow-lg shadow-slate-200"
                    >
                        Accept & Close
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

