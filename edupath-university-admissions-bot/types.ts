
export enum ProgramCategory {
  ENGINEERING = 'Engineering',
  TECHNOLOGY = 'Technology',
  MANAGEMENT = 'Management',
  HUMANITIES = 'Humanities',
  SCIENCE = 'Science',
  ARTS = 'Arts'
}

export interface UniversityProgram {
  id: string;
  name: string;
  category: ProgramCategory;
  department: string;
  duration: string;
  tuition: string;
  description: string;
  requirements: string[];
  deadline: string;
  image: string;
}

export interface Scholarship {
  id: string;
  name: string;
  amount: string;
  criteria: string;
  category: ProgramCategory | 'General';
  deadline: string;
  minGpa: number;
}

export interface ApplicationStep {
  id: string;
  task: string;
  completed: boolean;
  dueDate: string;
  category: 'Document' | 'Exam' | 'Payment' | 'Interview';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface StudentProfile {
  name: string;
  interests: string[];
  gpa: number;
  testScores: {
    sat?: number;
    act?: number;
  };
}
