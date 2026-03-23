// /lib/mockData.ts

export const mockUserProfiles = {
    "mock-seeker1": {
        id: "mock-seeker-profile-1",
        userId: "mock-seeker1",
        fullName: "Candidate Name 1",
        skills: ["Offset Printing", "Digital Printing", "Flexography"],
        experience: 5,
        location: "New York, NY",
        resumeUrl: "/uploads/resume_mock_1.pdf",
        applications: [
            {
                id: "mock-app-1",
                job: {
                    id: "mock-job-1",
                    title: "Pre-Press Technician",
                    company: { companyName: "PrintPack Enterprise 1" }
                },
                status: "UNDER_REVIEW",
                appliedAt: new Date().toISOString()
            }
        ]
    },
    "mock-company1": {
        id: "mock-company-profile-1",
        userId: "mock-company1",
        companyName: "PrintPack Enterprise 1",
        description: "Leading provider of advanced printing solutions.",
        industry: "Printing/Packaging",
        location: "New York, NY",
        isApproved: true,
        jobs: [
            {
                id: "mock-job-1",
                title: "Pre-Press Technician",
                location: "New York, NY",
                jobType: "Full-time",
                isOpen: true,
                createdAt: new Date().toISOString()
            }
        ],
        user: { email: "company1@printpackjobs.com" }
    }
};

export const mockJobs = [
    {
        id: "mock-job-1",
        companyId: "mock-company-profile-1",
        company: { companyName: "PrintPack Enterprise 1", location: "New York, NY" },
        title: "Pre-Press Technician",
        description: "We are looking for a skilled professional to join our dynamic printing team.",
        skills: ["Pre-press", "Adobe Illustrator"],
        experienceLevel: "2-5",
        location: "New York, NY",
        jobType: "Full-time",
        industry: "Printing/Packaging",
        salary: "$60,000 - $80,000",
        isOpen: true,
        createdAt: new Date().toISOString(),
    },
    {
        id: "mock-job-2",
        companyId: "mock-company-profile-2",
        company: { companyName: "Global Print Solutions", location: "Chicago, IL" },
        title: "Flexo Press Operator",
        description: "Operating state of the art flexography presses for packaging.",
        skills: ["Flexography", "Quality Control"],
        experienceLevel: "5+",
        location: "Chicago, IL",
        jobType: "Contract",
        industry: "Printing/Packaging",
        salary: "$70,000 - $90,000",
        isOpen: true,
        createdAt: new Date().toISOString(),
    }
];

export const mockCandidates = [
    {
        id: "mock-seeker-profile-1",
        userId: "mock-seeker1",
        fullName: "Candidate Name 1",
        skills: ["Offset Printing", "Digital Printing", "Flexography"],
        experience: 5,
        location: "New York, NY",
        resumeUrl: "/uploads/resume_mock_1.pdf",
    },
    {
        id: "mock-seeker-profile-2",
        userId: "mock-seeker2",
        fullName: "Jane Doe Technician",
        skills: ["Pre-press", "Color Management"],
        experience: 3,
        location: "Remote",
        resumeUrl: null,
    },
    {
        id: "mock-seeker-profile-3",
        userId: "mock-seeker3",
        fullName: "Alex Junior",
        skills: ["Packaging Design", "Basic Offset"],
        experience: 1,
        location: "Chicago, IL",
        resumeUrl: null,
    }
];

export const mockAdminStats = {
    userCount: 15,
    companyCount: 5,
    jobCount: 42,
    applicationCount: 128,
    unapprovedCompanies: [],
    recentJobs: mockJobs
};
