import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginSelectionPage() {
    return (
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-slate-100">
            <div className="w-full max-w-xl bg-white p-12 rounded-3xl shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in duration-500">
                <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Welcome Back</h1>
                <p className="text-xl text-slate-500 mb-10">Choose your account type to proceed securely.</p>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="border border-blue-100 hover:border-blue-300 hover:shadow-lg transition-all p-8 rounded-2xl flex flex-col items-center justify-center bg-blue-50/50">
                        <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Job Seeker</h3>
                        <p className="text-sm text-slate-500 mb-6 flex-1">Access your profile, resumes, and track job applications.</p>
                        <Link href="/login/seeker" className="w-full">
                            <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700">Login as Seeker</Button>
                        </Link>
                    </div>

                    <div className="border border-indigo-100 hover:border-indigo-300 hover:shadow-lg transition-all p-8 rounded-2xl flex flex-col items-center justify-center bg-indigo-50/50">
                        <div className="h-16 w-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Employer</h3>
                        <p className="text-sm text-slate-500 mb-6 flex-1">Post jobs, review candidates, and manage your company profile.</p>
                        <Link href="/login/company" className="w-full">
                            <Button size="lg" variant="outline" className="w-full border-indigo-600 text-indigo-600 hover:bg-indigo-50">Login as Employer</Button>
                        </Link>
                    </div>
                </div>

                <div className="mt-10 text-slate-500">
                    New to PrintPackJobs? <Link href="/register" className="text-blue-600 font-medium hover:underline">Create an account</Link>
                </div>
            </div>
        </div>
    );
}
