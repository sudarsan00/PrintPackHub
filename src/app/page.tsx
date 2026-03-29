import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1 w-full flex flex-col items-center justify-center bg-linear-to-b from-blue-50 to-white pt-24 pb-20 px-4 md:px-0">
        <div className="text-center max-w-4xl space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="flex justify-center">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary border-primary/20 px-4 py-1.5 text-sm font-semibold rounded-full mb-4 inline-flex items-center shadow-sm h-auto">
              The #1 Platform for the Printing & Packaging Industry 🏆
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Find the perfect <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">Print Pack</span> job today.
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Connecting specialized talent in digital printing, flexography, pre-press, and packaging with industry-leading companies globally.
          </p>

          {/* Hero Search Box */}
          <div className="mt-12 max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-xl shadow-blue-900/5 flex flex-col md:flex-row gap-2 border border-slate-100 relative z-10">
            <div className="flex-1 px-4 py-2 flex items-center gap-3">
              <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <Input className="border-0 shadow-none focus-visible:ring-0 text-lg px-0 h-12 bg-transparent" placeholder="Job title, keyword, or company..." />
            </div>
            <div className="w-px bg-slate-200 hidden md:block my-2" />
            <div className="flex-1 px-4 py-2 flex items-center gap-3">
              <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <Input className="border-0 shadow-none focus-visible:ring-0 text-lg px-0 h-12 bg-transparent" placeholder="City, state, or remote" />
            </div>
            <Link href="/jobs" className="w-full md:w-auto">
              <Button size="lg" className="h-14 px-8 rounded-xl text-lg font-semibold shadow-md w-full">Search Jobs</Button>
            </Link>
          </div>
        </div>

        {/* Categories / Popular Searches */}
        <div className="mt-20 pt-12 text-center w-full max-w-5xl px-4 border-t border-slate-100">
          <p className="text-sm font-semibold tracking-wider text-slate-500 uppercase mb-6">Popular Industry Roles</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Flexo Press Operator", "Pre-Press Technician", "Packaging Designer", "Offset Printing", "Quality Control", "Plant Manager", "Bindery Operator"].map((cat) => (
              <Link href={`/jobs?q=${encodeURIComponent(cat)}`} key={cat}>
                <Badge variant="outline" className="px-4 text-sm font-medium py-2 rounded-full hover:bg-slate-50 border-slate-200 text-slate-700 bg-white transition-colors cursor-pointer shadow-sm">
                  {cat}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Trust & Dual CTA Section */}
      <section className="bg-slate-900 py-24 text-center px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm flex flex-col items-center justify-center text-center hover:bg-white/10 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">I&apos;m a Job Seeker</h3>
            <p className="text-slate-300 mb-8 max-w-xs text-lg">Build your profile, upload your resume, and get hired instantly.</p>
            <Link href="/register/seeker" className="w-full max-w-xs">
              <Button size="lg" variant="default" className="w-full rounded-xl h-14 text-lg bg-blue-600 hover:bg-blue-500 text-white border-0 shadow-lg shadow-blue-600/20">Create Profile</Button>
            </Link>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm flex flex-col items-center justify-center text-center hover:bg-white/10 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">I&apos;m an Employer</h3>
            <p className="text-slate-300 mb-8 max-w-xs text-lg">Post jobs, search resumes, and hire the top print talent globally.</p>
            <Link href="/register/company" className="w-full max-w-xs">
              <Button size="lg" variant="outline" className="w-full rounded-xl h-14 text-lg bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white transition-colors">Post a Job</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
