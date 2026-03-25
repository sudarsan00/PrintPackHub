import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

process.env.DATABASE_URL = "file:./dev.db";
const prisma = new PrismaClient();

async function main() {
    console.log("Seeding database with PrintPackHub Mock Data...");

    // 1. CLEAR EXISTING DATA
    await prisma.interaction.deleteMany();
    await prisma.job.deleteMany();
    await prisma.companyProfile.deleteMany();
    await prisma.jobSeekerProfile.deleteMany();
    await prisma.user.deleteMany();

    // 2. CREATE ADMIN USER
    const adminPasswordHash = await bcrypt.hash("admin123", 10);
    await prisma.user.create({
        data: {
            email: "admin@printpackhub.com",
            passwordHash: adminPasswordHash,
            role: "ADMIN",
        },
    });

    // 3. CREATE COMPANY USERS AND PROFILES
    const companyPasswordHash = await bcrypt.hash("company123", 10);
    const companies = [];
    for (let i = 1; i <= 5; i++) {
        const user = await prisma.user.create({
            data: {
                email: `company${i}@printpackhub.com`,
                passwordHash: companyPasswordHash,
                role: "COMPANY",
                companyProfile: {
                    create: {
                        companyName: `PrintPack Enterprise ${i}`,
                        description: `Leading provider of advanced printing and packaging solutions (${i}).`,
                        industry: "Printing/Packaging",
                        location: ["New York, NY", "Chicago, IL", "Los Angeles, CA", "Dallas, TX", "Miami, FL"][i - 1],
                        isApproved: true,
                    },
                },
            },
            include: { companyProfile: true },
        });
        companies.push(user.companyProfile!);
    }

    // 4. CREATE JOB SEEKER USERS AND PROFILES
    const seekerPasswordHash = await bcrypt.hash("seeker123", 10);
    const seekers = [];
    const skillsList = [
        "Offset Printing", "Digital Printing", "Flexography", "Packaging Design",
        "Quality Control", "Pre-press", "Color Management", "Adobe Illustrator",
        "Die Cutting", "Logistics"
    ];
    const locations = ["New York, NY", "Chicago, IL", "Los Angeles, CA", "Dallas, TX", "Miami, FL", "Remote"];

    for (let i = 1; i <= 10; i++) {
        // Pick 3 random skills
        const randomSkills = skillsList.sort(() => 0.5 - Math.random()).slice(0, 3).join(", ");
        const user = await prisma.user.create({
            data: {
                email: `candidate${i}@printpackhub.com`,
                passwordHash: seekerPasswordHash,
                role: "JOB_SEEKER",
                jobSeekerProfile: {
                    create: {
                        fullName: `Candidate Name ${i}`,
                        skills: randomSkills,
                        experience: Math.floor(Math.random() * 10), // 0 to 9 years
                        location: locations[i % locations.length],
                        resumeUrl: `/uploads/resume_mock_${i}.pdf`,
                    },
                },
            },
            include: { jobSeekerProfile: true },
        });
        seekers.push(user.jobSeekerProfile!);
    }

    // 5. CREATE JOBS
    const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
    const experienceLevels = ["0-2", "2-5", "5+"];
    const jobTitles = [
        "Machine Operator", "Pre-Press Technician", "Packaging Engineer",
        "Print Production Manager", "Quality Assurance Technician",
        "Graphic Designer (Packaging)", "Flexo Press Operator", "Logistics Coordinator"
    ];

    const jobs = [];
    for (let i = 1; i <= 20; i++) {
        const company = companies[Math.floor(Math.random() * companies.length)];
        const randomSkills = skillsList.sort(() => 0.5 - Math.random()).slice(0, 2).join(", ");

        const job = await prisma.job.create({
            data: {
                companyId: company.id,
                title: jobTitles[Math.floor(Math.random() * jobTitles.length)],
                description: "We are looking for a skilled professional to join our dynamic printing and packaging team.",
                skills: randomSkills,
                experienceLevel: experienceLevels[Math.floor(Math.random() * experienceLevels.length)],
                location: company.location, // Usually local to the company
                jobType: jobTypes[Math.floor(Math.random() * jobTypes.length)],
                industry: "Printing/Packaging",
                salary: `$${50_000 + Math.floor(Math.random() * 50_000)} - $${100_000 + Math.floor(Math.random() * 30_000)}`,
                isOpen: true,
            },
        });
        jobs.push(job);
    }

    // 6. CREATE INTERACTIONS (Company-Driven)
    const interactionStatuses = ["SHORTLISTED", "INTERVIEW_REQUESTED", "AWAITING_RESPONSE", "RESCHEDULE_PENDING", "INTERVIEW_SCHEDULED", "IN_PROGRESS", "SELECTED", "REJECTED"];

    let interactionsCreated = 0;
    while (interactionsCreated < 30) {
        const randomCompany = companies[Math.floor(Math.random() * companies.length)];
        const randomSeeker = seekers[Math.floor(Math.random() * seekers.length)];
        // Optional job link
        const randomJob = Math.random() > 0.5 ? jobs.find(j => j.companyId === randomCompany.id) : null;
        const randomStatus = interactionStatuses[Math.floor(Math.random() * interactionStatuses.length)];

        try {
            await prisma.interaction.create({
                data: {
                    companyId: randomCompany.id,
                    jobSeekerId: randomSeeker.id,
                    jobId: randomJob?.id || null,
                    status: randomStatus,
                    proposedDate: ["INTERVIEW_REQUESTED", "AWAITING_RESPONSE", "INTERVIEW_SCHEDULED"].includes(randomStatus) ? "2026-04-10T10:00:00Z" : null,
                    interviewMode: ["INTERVIEW_REQUESTED", "AWAITING_RESPONSE", "INTERVIEW_SCHEDULED"].includes(randomStatus) ? "Online (Zoom)" : null,
                },
            });

            // If selected, update isHired
            if (randomStatus === "SELECTED") {
                await prisma.jobSeekerProfile.update({
                    where: { id: randomSeeker.id },
                    data: { isHired: true }
                });
            }

            interactionsCreated++;
        } catch (e) {
            // Ignore unique constraint violation
        }
    }

    console.log("Database seeded successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
