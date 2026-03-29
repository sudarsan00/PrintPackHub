import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, User } from "lucide-react";

export default function RegisterLandingPage() {
    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 bg-slate-50">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-4">
                        Join PrintPackHub
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Choose your account type below to get started. Whether you're looking for your next big opportunity or building a world-class team, we've got you covered.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {/* Seeker Card */}
                    <Link href="/register/seeker" className="group">
                        <Card className="h-full border-2 border-transparent transition-all duration-300 hover:border-blue-500 hover:shadow-2xl cursor-pointer">
                            <CardHeader className="text-center pb-2">
                                <div className="mx-auto bg-blue-100 p-4 rounded-full mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                                    <User className="h-8 w-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
                                </div>
                                <CardTitle className="text-2xl font-bold">I'm a Job Seeker</CardTitle>
                                <CardDescription className="text-base pt-2">
                                    I want to find a job, upload my resume, and get hired by top printing and packaging companies.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="text-center pt-4">
                                <span className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 group-hover:bg-blue-700 w-full transition-colors">
                                    Sign Up as Seeker
                                </span>
                            </CardContent>
                        </Card>
                    </Link>

                    {/* Company Card */}
                    <Link href="/register/company" className="group">
                        <Card className="h-full border-2 border-transparent transition-all duration-300 hover:border-emerald-500 hover:shadow-2xl cursor-pointer">
                            <CardHeader className="text-center pb-2">
                                <div className="mx-auto bg-emerald-100 p-4 rounded-full mb-4 group-hover:bg-emerald-600 transition-colors duration-300">
                                    <Building2 className="h-8 w-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                                </div>
                                <CardTitle className="text-2xl font-bold">I'm an Employer</CardTitle>
                                <CardDescription className="text-base pt-2">
                                    I want to post jobs, search resumes, and hire talented professionals in the industry.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="text-center pt-4">
                                <span className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 group-hover:bg-emerald-700 w-full transition-colors">
                                    Sign Up as Employer
                                </span>
                            </CardContent>
                        </Card>
                    </Link>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-slate-600">
                        Already have an account?{" "}
                        <Link href="/login/seeker" className="font-semibold text-slate-900 hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
