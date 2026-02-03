// ===================================
// JansAarthi - Data Store
// All schemes, jobs, exams in one place
// ====================================

const SCHEMES_DATA = {
    student: [
        {
            id: 1,
            name: "National Scholarship Portal",
            type: "Central Scheme",
            description: "Apply for 100+ central government scholarships",
            amount: "₹75,000",
            eligibility: "Merit-Based",
            deadline: "Mar 31, 2026",
            link: "https://scholarships.gov.in"
        },
        {
            id: 2,
            name: "PM Vidya Lakshmi",
            type: "Central Scheme",
            description: "Educational loans for meritorious students",
            amount: "Up to ₹10 Lakhs",
            eligibility: "75%+ marks",
            deadline: "Ongoing",
            link: "https://vidyalakshmi.nsdl.com"
        },
        {
            id: 3,
            name: "AICTE Scholarships",
            type: "Central Scheme",
            description: "Engineering and technical education scholarships",
            amount: "₹50,000 - ₹1 Lakh",
            eligibility: "Engineering students",
            deadline: "Jun 30, 2026",
            link: "https://www.aicte-india.org"
        },
        {
            id: 4,
            name: "UGC Merit Scholarships",
            type: "Central Scheme",
            description: "Merit-based scholarships for merit-cum-means",
            amount: "₹25,000 - ₹1 Lakh",
            eligibility: "80%+ marks",
            deadline: "May 15, 2026",
            link: "https://ugc.ac.in"
        }
    ],
    farmer: [
        {
            id: 1,
            name: "PM-KISAN",
            type: "Central Scheme",
            description: "Income support scheme providing ₹6,000 per year",
            amount: "₹6,000/year",
            eligibility: "All landholding farmers",
            link: "https://pmkisan.gov.in"
        },
        {
            id: 2,
            name: "Soil Health Card",
            type: "Central Scheme",
            description: "Free soil testing and recommendations",
            amount: "Free",
            eligibility: "All farmers",
            link: "https://soilhealth.dac.gov.in"
        },
        {
            id: 3,
            name: "Pradhan Mantri Fasal Bima Yojana",
            type: "Central Scheme",
            description: "Crop insurance for natural calamities",
            amount: "Premium subsidy",
            eligibility: "Farmer with land",
            link: "https://pmfby.gov.in"
        },
        {
            id: 4,
            name: "Paramparagat Krishi Vikas Yojana",
            type: "Central Scheme",
            description: "Organic farming promotion",
            amount: "₹50,000/hectare subsidy",
            eligibility: "Interested farmers",
            link: "https://pkvybharat.gov.in"
        }
    ],
    jobseeker: [
        {
            id: 1,
            name: "Startup India Initiative",
            type: "Central Scheme",
            description: "Support for startups with tax benefits and funding",
            amount: "Up to ₹1 Crore",
            eligibility: "Innovative business idea",
            link: "https://www.startupindia.gov.in"
        },
        {
            id: 2,
            name: "Stand-Up India Scheme",
            type: "Central Scheme",
            description: "Bank loans for SC/ST and women entrepreneurs",
            amount: "₹10 Lakh - ₹1 Crore",
            eligibility: "SC/ST, Women entrepreneurs",
            link: "https://standupmitra.in"
        },
        {
            id: 3,
            name: "PM Employment Generation Programme",
            type: "Central Scheme",
            description: "Credit-linked subsidy for micro-enterprises",
            amount: "15-35% of project cost",
            eligibility: "New micro-enterprises",
            link: "https://pmegp.gov.in"
        },
        {
            id: 4,
            name: "PMKVY - Skill Development",
            type: "Central Scheme",
            description: "Free skill training in 40+ trades",
            amount: "Free training + certificate",
            eligibility: "18-45 years",
            link: "https://pmkvy.gov.in"
        }
    ]
};

const JOBS_DATA = [
    {
        id: 1,
        title: "SSC CGL (Group B & C)",
        organization: "Staff Selection Commission",
        salary: "₹44,900 - ₹1,42,400",
        vacancies: "17,727 Posts",
        ageLimit: "18 - 32 Years",
        qualification: "12th/Graduate",
        examDate: "May 2026",
        link: "https://ssc.gov.in"
    },
    {
        id: 2,
        title: "RRB NTPC (Non-Technical)",
        organization: "Railway Recruitment Board",
        salary: "₹21,700 - ₹35,400",
        vacancies: "11,558 Posts",
        ageLimit: "18 - 33 Years",
        qualification: "12th / Graduate",
        examDate: "Jun 2026",
        link: "https://indianrailways.gov.in"
    },
    {
        id: 3,
        title: "UPSC Civil Services (IAS/IPS/IFS)",
        organization: "Union Public Service Commission",
        salary: "₹56,100 - ₹2,50,000",
        vacancies: "1000+ Posts",
        ageLimit: "21 - 32 Years",
        qualification: "Any degree",
        examDate: "May 2026",
        link: "https://upsc.gov.in"
    },
    {
        id: 4,
        title: "Banking Sector Jobs (IBPS/SBI)",
        organization: "Banking Sector",
        salary: "₹20,600 - ₹56,000",
        vacancies: "2000+ Posts",
        ageLimit: "20 - 30 Years",
        qualification: "12th/Graduate",
        examDate: "Mar 2026",
        link: "https://www.ibps.in"
    }
];

const EXAMS_DATA = [
    {
        id: 1,
        name: "JEE Main",
        fullName: "Joint Entrance Examination Main",
        description: "Engineering entrance exam for NIT/IIIT admission",
        eligibility: "12th pass",
        registrationDate: "Jan 2026",
        examDate: "Apr 2026",
        link: "https://jeemain.nta.ac.in"
    },
    {
        id: 2,
        name: "NEET",
        fullName: "National Eligibility cum Entrance Test",
        description: "Medical entrance exam for MBBS/BDS admission",
        eligibility: "12th (PCB)",
        registrationDate: "Feb 2026",
        examDate: "May 2026",
        link: "https://neet.nta.ac.in"
    },
    {
        id: 3,
        name: "CAT",
        fullName: "Common Admission Test",
        description: "MBA entrance exam for IIMs and B-schools",
        eligibility: "Bachelor's degree",
        registrationDate: "Aug 2026",
        examDate: "Nov 2026",
        link: "https://iimcat.ac.in"
    },
    {
        id: 4,
        name: "UPSC",
        fullName: "Union Public Service Commission",
        description: "IAS/IPS/IFS exam for civil services",
        eligibility: "Bachelor's degree",
        registrationDate: "Feb 2026",
        examDate: "May 2026",
        link: "https://upsc.gov.in"
    }
];

const AI_RESPONSES = {
    student: {
        keywords: {
            scholarship: "I can help you find scholarships! We have 500+ scholarship opportunities. Tell me your marks, family income, and desired course. Use the search feature on the dashboard to filter scholarships based on your eligibility.",
            exam: "Popular exams: JEE Main (Engineering), NEET (Medical), CAT (MBA), UPSC (Civil Services), CLAT (Law). Each has different eligibility and preparation timelines. Which exam are you preparing for?",
            loan: "PM Vidya Lakshmi offers educational loans up to ₹10 lakhs with easy repayment options. Visit the scheme details to check eligibility based on your marks and family income.",
            eligibility: "Eligibility varies by scheme. Common criteria: Marks (60-90%), Family Income (< ₹6 lakhs), Caste/Religion (some schemes), Course type. Use our filter to find schemes matching your profile!",
            career: "Career guidance: First identify your interests (Science/Commerce/Arts). Then choose entrance exam accordingly. Join coaching if needed. Our AI can recommend schemes matching your path."
        },
        default: "I'm here to help! Ask me about scholarships, entrance exams, career guidance, or government education schemes. You can also use the search bar to find specific opportunities."
    },
    farmer: {
        keywords: {
            subsidy: "PM-KISAN gives ₹6,000/year in 3 installments. Paramparagat Krishi Vikas Yojana offers ₹50,000/hectare for organic farming. Pradhan Mantri Fasal Bima Yojana insures your crops against natural calamities.",
            crop: "Tell me your crop type. I can recommend: Wheat - PM-KISAN + Paramparagat scheme. Rice - Insurance + market linkage. Cotton - Price support scheme. Use our scheme filter based on your crop.",
            price: "Real-time mandi prices updated daily. Check market rates in your district. Sell directly to e-markets for better prices. Join farmer producer organizations for bulk selling.",
            weather: "Check 7-day forecast on dashboard. Heavy rain? Reduce irrigation. High temperature? Use mulching. Clear weather? Plan fertilizer application. Our AI gives crop-specific recommendations based on weather.",
            loan: "Agricultural loans available through NABARD and banks. Collateral-free loans for SC/ST farmers. Prompt repayment discount. Visit nationalized banks for details."
        },
        default: "Namaste! I'm your farming assistant. Ask about government subsidies, crop recommendations, weather, market prices, or agricultural schemes. Share your crop type for personalized advice."
    },
    jobseeker: {
        keywords: {
            job: "10,000+ government jobs available! SSC has 17,727 posts, Railway has 11,558. UPSC offers 1000+ civil service positions. Filter by your qualification and age on the dashboard.",
            exam: "Prepare with our resources: Mock tests, study materials, books, previous papers. Our AI chatbot provides strategy tips. Most competitive: UPSC (1 in 10,000), SSC (1 in 1000).",
            startup: "Startup India offers tax exemption, patent benefits, funding support, and incubation. You need: Business plan, registration, innovative idea. Explore Stand-Up India for ₹10 Lakh loans.",
            skill: "PMKVY offers free training in IT, retail, manufacturing, hospitality. Duration: 1-6 months. Completion gives certificate + placement support. 40+ trades available.",
            resume: "Good resume = 40% chance of interview. Include: Skills, Projects, Internships, Achievements. Use our resume builder. Tailor for each job. Keep it 1 page.",
            interview: "Interview prep: Research company, practice with mock interviews, be punctual, dress formally, ask questions about role. Our chatbot provides common Q&A for government job interviews."
        },
        default: "Hello! Ready to find your dream job? Ask about government jobs, skill development, interviews, resume building, or entrepreneurship schemes. I'm here to guide you!"
    }
};

// Utility Functions
function searchSchemes(role, query) {
    if (!SCHEMES_DATA[role]) return [];
    return SCHEMES_DATA[role].filter(scheme => 
        scheme.name.toLowerCase().includes(query.toLowerCase()) ||
        scheme.description.toLowerCase().includes(query.toLowerCase())
    );
}

function searchJobs(query) {
    return JOBS_DATA.filter(job =>
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.organization.toLowerCase().includes(query.toLowerCase())
    );
}

function searchExams(query) {
    return EXAMS_DATA.filter(exam =>
        exam.name.toLowerCase().includes(query.toLowerCase()) ||
        exam.fullName.toLowerCase().includes(query.toLowerCase())
    );
}

function getAIResponse(role, userQuery) {
    const roleResponses = AI_RESPONSES[role] || AI_RESPONSES.student;
    const lowerQuery = userQuery.toLowerCase();
    
    for (let keyword in roleResponses.keywords) {
        if (lowerQuery.includes(keyword)) {
            return roleResponses.keywords[keyword];
        }
    }
    
    return roleResponses.default;
}
