
import { ProgramCategory, UniversityProgram, Scholarship, ApplicationStep } from './types';

export const UNIVERSITY_NAME = "Global Horizon University";

export const MOCK_PROGRAMS: UniversityProgram[] = [
  // Core Engineering
  {
    id: "eng-1",
    name: "Computer Science Engineering (CSE)",
    category: ProgramCategory.ENGINEERING,
    department: "School of Engineering",
    duration: "4 Years",
    tuition: "$35,000/yr",
    description: "Foundational computer science principles, hardware-software integration, and system design.",
    requirements: ["Calculus II", "Physics HL", "SAT 1350+"],
    deadline: "2024-12-15",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "eng-2",
    name: "Electronics & Communication (ECE)",
    category: ProgramCategory.ENGINEERING,
    department: "School of Engineering",
    duration: "4 Years",
    tuition: "$34,000/yr",
    description: "Design and development of electronic systems and communication protocols.",
    requirements: ["Physics HL", "Advanced Algebra", "Chemistry"],
    deadline: "2024-12-15",
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "eng-3",
    name: "Electrical & Electronics (EEE)",
    category: ProgramCategory.ENGINEERING,
    department: "School of Engineering",
    duration: "4 Years",
    tuition: "$34,000/yr",
    description: "Power systems, circuit theory, and sustainable energy solutions.",
    requirements: ["Mathematics HL", "Physics HL"],
    deadline: "2024-12-15",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "eng-4",
    name: "Civil Engineering",
    category: ProgramCategory.ENGINEERING,
    department: "School of Engineering",
    duration: "4 Years",
    tuition: "$32,000/yr",
    description: "Infrastructure planning, structural analysis, and construction management.",
    requirements: ["Physics", "Mechanics", "Drafting Skills"],
    deadline: "2024-12-01",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "eng-5",
    name: "Mechanical Engineering",
    category: ProgramCategory.ENGINEERING,
    department: "School of Engineering",
    duration: "4 Years",
    tuition: "$33,000/yr",
    description: "Thermodynamics, robotics, and advanced manufacturing processes.",
    requirements: ["Physics HL", "Calculus III"],
    deadline: "2024-12-01",
    image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=400&q=80"
  },
  // Emerging Technology
  {
    id: "tech-1",
    name: "Artificial Intelligence (AI)",
    category: ProgramCategory.TECHNOLOGY,
    department: "School of Technology",
    duration: "4 Years",
    tuition: "$38,000/yr",
    description: "Deep learning, neural networks, and cognitive computing.",
    requirements: ["Statistics", "Linear Algebra", "Coding Portfolio"],
    deadline: "2025-01-10",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "tech-2",
    name: "Data Science (DS)",
    category: ProgramCategory.TECHNOLOGY,
    department: "School of Technology",
    duration: "4 Years",
    tuition: "$37,000/yr",
    description: "Big data analytics, predictive modeling, and data visualization.",
    requirements: ["Mathematics HL", "Python proficiency"],
    deadline: "2025-01-10",
    image: "https://images.unsplash.com/photo-1551288049-bbda38a594a0?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "tech-3",
    name: "AI and Machine Learning (AIML)",
    category: ProgramCategory.TECHNOLOGY,
    department: "School of Technology",
    duration: "4 Years",
    tuition: "$38,500/yr",
    description: "Specialized track focusing on the practical deployment of ML models.",
    requirements: ["Calculus", "Probability", "Programming Interview"],
    deadline: "2025-01-10",
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "tech-4",
    name: "Information Technology (IT)",
    category: ProgramCategory.TECHNOLOGY,
    department: "School of Technology",
    duration: "4 Years",
    tuition: "$31,000/yr",
    description: "Cloud computing, cybersecurity, and enterprise network management.",
    requirements: ["Technical Aptitude", "Logic Test"],
    deadline: "2024-11-30",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80"
  }
];

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
  {
    id: "s1",
    name: "President's Excellence Scholarship",
    amount: "$20,000",
    criteria: "Merit-based for top 5% of applicants",
    category: "General",
    deadline: "2024-12-30",
    minGpa: 3.9
  },
  {
    id: "s2",
    name: "Women in Engineering Grant",
    amount: "$15,000",
    criteria: "Female applicants in Engineering/Tech",
    category: ProgramCategory.ENGINEERING,
    deadline: "2025-01-15",
    minGpa: 3.5
  },
  {
    id: "s3",
    name: "Innovation Leaders Fund",
    amount: "$10,000",
    criteria: "Portfolio of original projects",
    category: ProgramCategory.TECHNOLOGY,
    deadline: "2024-12-01",
    minGpa: 3.2
  },
  {
    id: "s4",
    name: "Community Impact Scholarship",
    amount: "$8,000",
    criteria: "Significant volunteer work",
    category: "General",
    deadline: "2025-02-01",
    minGpa: 3.0
  }
];

export const INITIAL_STEPS: ApplicationStep[] = [
  { id: "step1", task: "Submit High School Transcripts", completed: true, dueDate: "2024-11-01", category: "Document" },
  { id: "step2", task: "SAT/ACT Scores Submission", completed: false, dueDate: "2024-11-15", category: "Exam" },
  { id: "step3", task: "Personal Statement Draft", completed: false, dueDate: "2024-12-01", category: "Document" },
  { id: "step4", task: "Two Letters of Recommendation", completed: false, dueDate: "2024-12-10", category: "Document" },
  { id: "step5", task: "Application Fee Payment", completed: false, dueDate: "2024-12-15", category: "Payment" },
  { id: "step6", task: "Department Interview", completed: false, dueDate: "2025-01-05", category: "Interview" }
];
