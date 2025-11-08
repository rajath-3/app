// Comprehensive Mock Data for DSCE Alumni Connect App

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Alumni' | 'Student' | 'Faculty' | 'Recruiter' | 'Admin';
  batch?: number;
  department?: string;
  company?: string;
  position?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  avatar?: string;
  phone?: string;
  linkedin?: string;
  joinedDate: string;
  isOnline?: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  location: string;
  type: 'Conference' | 'Workshop' | 'Meetup' | 'Webinar' | 'Alumni Meet' | 'Career Fair';
  attendees: number;
  maxAttendees?: number;
  organizer: string;
  imageUrl?: string;
  isVirtual: boolean;
  registrationDeadline?: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Remote';
  description: string;
  requirements: string[];
  salary?: string;
  postedBy: string;
  postedDate: string;
  deadline?: string;
  applicants?: number;
  experienceLevel: 'Entry' | 'Mid' | 'Senior';
}

export interface Message {
  id: string;
  fromId: string;
  toId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ChatConversation {
  id: string;
  userId: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: string;
  authorId: string;
  category: string;
  tags: string[];
  createdAt: string;
  upvotes: number;
  comments: number;
  isResolved?: boolean;
}

export interface Mentor {
  id: string;
  userId: string;
  expertise: string[];
  experience: string;
  availability: string;
  sessionsCompleted: number;
  rating: number;
  bio: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'event' | 'message' | 'job' | 'connection' | 'announcement';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

// Mock Users Data
export const users: User[] = [
  { id: '1', name: 'Rohan Sharma', email: 'rohan@tcs.com', role: 'Alumni', batch: 2018, department: 'CSE', company: 'TCS', position: 'Senior Software Engineer', location: 'Bangalore', bio: 'Passionate about cloud computing and DevOps', skills: ['Java', 'AWS', 'Docker', 'Kubernetes'], joinedDate: '2023-01-15', isOnline: true, phone: '+91 98765 43210', linkedin: 'linkedin.com/in/rohansharma' },
  { id: '2', name: 'Priya Menon', email: 'priya@dsce.edu.in', role: 'Student', batch: 2025, department: 'CSE', location: 'Bangalore', bio: 'Aspiring AI/ML engineer', skills: ['Python', 'TensorFlow', 'Machine Learning'], joinedDate: '2024-06-20', isOnline: false, phone: '+91 98765 43211' },
  { id: '3', name: 'Arjun Reddy', email: 'arjun@microsoft.com', role: 'Alumni', batch: 2017, department: 'CSE', company: 'Microsoft', position: 'Principal Engineer', location: 'Hyderabad', bio: 'Building scalable distributed systems', skills: ['C++', 'System Design', 'Distributed Systems'], joinedDate: '2023-02-10', isOnline: true, phone: '+91 98765 43212', linkedin: 'linkedin.com/in/arjunreddy' },
  { id: '4', name: 'Sneha Patel', email: 'sneha@google.com', role: 'Alumni', batch: 2019, department: 'CSE', company: 'Google', position: 'Software Engineer II', location: 'Bangalore', bio: 'Frontend enthusiast and UX advocate', skills: ['React', 'TypeScript', 'UI/UX Design'], joinedDate: '2023-03-05', isOnline: false, phone: '+91 98765 43213', linkedin: 'linkedin.com/in/snehapatel' },
  { id: '5', name: 'Vikram Singh', email: 'vikram@amazon.com', role: 'Alumni', batch: 2016, department: 'CSE', company: 'Amazon', position: 'Sr. SDE', location: 'Seattle, USA', bio: 'E-commerce platform architect', skills: ['Java', 'Spring Boot', 'Microservices'], joinedDate: '2023-01-20', isOnline: true, phone: '+1 206 555 0100', linkedin: 'linkedin.com/in/vikramsingh' },
  { id: '6', name: 'Ananya Kumar', email: 'ananya@flipkart.com', role: 'Alumni', batch: 2020, department: 'CSE', company: 'Flipkart', position: 'Product Engineer', location: 'Bangalore', bio: 'Building next-gen shopping experiences', skills: ['React Native', 'Node.js', 'MongoDB'], joinedDate: '2023-04-12', isOnline: false, phone: '+91 98765 43214' },
  { id: '7', name: 'Rajesh Iyer', email: 'rajesh@infosys.com', role: 'Alumni', batch: 2015, department: 'ISE', company: 'Infosys', position: 'Technical Architect', location: 'Bangalore', bio: 'Enterprise solutions expert', skills: ['SAP', 'Oracle', 'Enterprise Architecture'], joinedDate: '2023-01-25', isOnline: true, phone: '+91 98765 43215' },
  { id: '8', name: 'Divya Nair', email: 'divya@wipro.com', role: 'Alumni', batch: 2019, department: 'ECE', company: 'Wipro', position: 'Senior Analyst', location: 'Bangalore', bio: 'Data analytics and visualization', skills: ['Python', 'Tableau', 'SQL', 'PowerBI'], joinedDate: '2023-05-18', isOnline: false, phone: '+91 98765 43216' },
  { id: '9', name: 'Karthik Rao', email: 'karthik@swiggy.com', role: 'Alumni', batch: 2021, department: 'CSE', company: 'Swiggy', position: 'Backend Engineer', location: 'Bangalore', bio: 'Food tech and logistics optimization', skills: ['Go', 'PostgreSQL', 'Redis', 'Kafka'], joinedDate: '2023-06-22', isOnline: true, phone: '+91 98765 43217' },
  { id: '10', name: 'Meera Desai', email: 'meera@adobe.com', role: 'Alumni', batch: 2018, department: 'CSE', company: 'Adobe', position: 'UI/UX Engineer', location: 'Noida', bio: 'Creative coding and design systems', skills: ['JavaScript', 'CSS', 'Figma', 'After Effects'], joinedDate: '2023-03-30', isOnline: false, phone: '+91 98765 43218' },
  { id: '11', name: 'Aditya Verma', email: 'aditya@dsce.edu.in', role: 'Faculty', department: 'CSE', company: 'DSCE', position: 'Assistant Professor', location: 'Bangalore', bio: 'Teaching Data Structures and Algorithms', skills: ['Teaching', 'Research', 'Algorithms'], joinedDate: '2023-01-10', isOnline: true, phone: '+91 98765 43219' },
  { id: '12', name: 'Sarah Johnson', email: 'sarah@accenture.com', role: 'Recruiter', company: 'Accenture', position: 'Talent Acquisition Lead', location: 'Bangalore', bio: 'Hiring top tech talent', joinedDate: '2023-07-01', isOnline: true, phone: '+91 98765 43220' },
];

// Mock Events Data
export const events: Event[] = [
  { id: '1', title: 'DSCE Annual Alumni Meet 2025', description: 'Join us for the grand annual alumni meet with networking sessions, cultural programs, and more!', date: '2025-12-15', endDate: '2025-12-15', location: 'DSCE Campus, Bangalore', type: 'Alumni Meet', attendees: 450, maxAttendees: 500, organizer: 'DSCE Alumni Committee', isVirtual: false, status: 'Upcoming', registrationDeadline: '2025-12-10' },
  { id: '2', title: 'Cloud Computing Workshop', description: 'Hands-on workshop on AWS, Azure, and GCP by industry experts', date: '2025-08-20', location: 'Online - Zoom', type: 'Workshop', attendees: 120, maxAttendees: 150, organizer: 'Rohan Sharma', isVirtual: true, status: 'Upcoming', registrationDeadline: '2025-08-15' },
  { id: '3', title: 'Career Fair 2025', description: 'Meet top recruiters from leading companies. Bring your resumes!', date: '2025-09-05', endDate: '2025-09-06', location: 'DSCE Auditorium', type: 'Career Fair', attendees: 300, maxAttendees: 400, organizer: 'Placement Cell', isVirtual: false, status: 'Upcoming', registrationDeadline: '2025-08-30' },
  { id: '4', title: 'AI/ML Innovation Summit', description: 'Latest trends in artificial intelligence and machine learning', date: '2025-10-12', location: 'Bangalore Convention Center', type: 'Conference', attendees: 250, maxAttendees: 300, organizer: 'Tech Alumni Association', isVirtual: false, status: 'Upcoming', registrationDeadline: '2025-10-05' },
  { id: '5', title: 'Startup Pitch Night', description: 'Alumni startups showcase their ventures. Networking and investor connect.', date: '2025-11-08', location: 'Online - Google Meet', type: 'Webinar', attendees: 80, organizer: 'Entrepreneurship Cell', isVirtual: true, status: 'Upcoming', registrationDeadline: '2025-11-01' },
  { id: '6', title: 'Tech Talk: Building Scalable Systems', description: 'Learn from Arjun Reddy about distributed systems at Microsoft', date: '2025-07-25', location: 'Online - Zoom', type: 'Webinar', attendees: 200, organizer: 'Arjun Reddy', isVirtual: true, status: 'Completed', registrationDeadline: '2025-07-20' },
  { id: '7', title: 'Women in Tech Meetup', description: 'Empowering women in technology. Panel discussion and networking.', date: '2025-08-15', location: 'DSCE Campus', type: 'Meetup', attendees: 60, maxAttendees: 80, organizer: 'Sneha Patel', isVirtual: false, status: 'Upcoming', registrationDeadline: '2025-08-10' },
  { id: '8', title: 'Coding Marathon 2025', description: '24-hour hackathon with exciting prizes and mentorship', date: '2025-09-20', endDate: '2025-09-21', location: 'DSCE Computer Labs', type: 'Workshop', attendees: 150, maxAttendees: 200, organizer: 'CSE Department', isVirtual: false, status: 'Upcoming', registrationDeadline: '2025-09-15' },
];

// Mock Jobs Data
export const jobs: Job[] = [
  { id: '1', title: 'Frontend Engineer', company: 'Google', location: 'Bangalore', type: 'Full-time', description: 'Build amazing user interfaces for Google products', requirements: ['React', 'TypeScript', '3+ years experience'], salary: '₹25-35 LPA', postedBy: 'Sneha Patel', postedDate: '2025-07-01', deadline: '2025-08-15', applicants: 45, experienceLevel: 'Mid' },
  { id: '2', title: 'Backend Developer', company: 'Amazon', location: 'Hyderabad', type: 'Full-time', description: 'Design and build scalable backend services', requirements: ['Java', 'Spring Boot', 'Microservices', '5+ years'], salary: '₹30-45 LPA', postedBy: 'Vikram Singh', postedDate: '2025-07-05', deadline: '2025-08-20', applicants: 67, experienceLevel: 'Senior' },
  { id: '3', title: 'Software Engineer Intern', company: 'Microsoft', location: 'Bangalore', type: 'Internship', description: 'Work on cutting-edge cloud technologies', requirements: ['C++/Python', 'Data Structures', 'Currently pursuing B.Tech'], salary: '₹50,000/month', postedBy: 'Arjun Reddy', postedDate: '2025-07-10', deadline: '2025-08-01', applicants: 120, experienceLevel: 'Entry' },
  { id: '4', title: 'Full Stack Developer', company: 'Flipkart', location: 'Bangalore', type: 'Full-time', description: 'Build end-to-end features for e-commerce platform', requirements: ['React', 'Node.js', 'MongoDB', '2-4 years'], salary: '₹20-28 LPA', postedBy: 'Ananya Kumar', postedDate: '2025-06-28', deadline: '2025-08-10', applicants: 89, experienceLevel: 'Mid' },
  { id: '5', title: 'DevOps Engineer', company: 'TCS', location: 'Remote', type: 'Remote', description: 'Manage CI/CD pipelines and cloud infrastructure', requirements: ['AWS/Azure', 'Docker', 'Kubernetes', '3+ years'], salary: '₹18-25 LPA', postedBy: 'Rohan Sharma', postedDate: '2025-07-08', deadline: '2025-08-25', applicants: 34, experienceLevel: 'Mid' },
  { id: '6', title: 'Data Scientist', company: 'Wipro', location: 'Bangalore', type: 'Full-time', description: 'Build ML models for business insights', requirements: ['Python', 'TensorFlow', 'Statistics', '2+ years'], salary: '₹15-22 LPA', postedBy: 'Divya Nair', postedDate: '2025-07-12', deadline: '2025-08-18', applicants: 56, experienceLevel: 'Mid' },
  { id: '7', title: 'Mobile App Developer', company: 'Swiggy', location: 'Bangalore', type: 'Full-time', description: 'Develop native Android/iOS applications', requirements: ['React Native', 'TypeScript', '2+ years'], salary: '₹18-26 LPA', postedBy: 'Karthik Rao', postedDate: '2025-07-15', deadline: '2025-08-30', applicants: 41, experienceLevel: 'Mid' },
  { id: '8', title: 'UI/UX Designer', company: 'Adobe', location: 'Noida', type: 'Full-time', description: 'Design beautiful and intuitive user experiences', requirements: ['Figma', 'Adobe XD', 'Portfolio', '3+ years'], salary: '₹20-30 LPA', postedBy: 'Meera Desai', postedDate: '2025-07-18', deadline: '2025-09-01', applicants: 28, experienceLevel: 'Mid' },
];

// Mock Messages Data
export const messages: Message[] = [
  { id: '1', fromId: '1', toId: '2', message: 'Hey Priya! How are your semester exams going?', timestamp: '2025-07-18T10:30:00', read: true },
  { id: '2', fromId: '2', toId: '1', message: 'Hi Rohan! They are going well. Thanks for asking!', timestamp: '2025-07-18T10:35:00', read: true },
  { id: '3', fromId: '1', toId: '2', message: 'Great! Let me know if you need any help with cloud computing topics.', timestamp: '2025-07-18T10:40:00', read: true },
  { id: '4', fromId: '3', toId: '1', message: 'Rohan, are you attending the alumni meet in December?', timestamp: '2025-07-18T14:20:00', read: false },
  { id: '5', fromId: '4', toId: '1', message: 'Would love to catch up! Coffee this weekend?', timestamp: '2025-07-18T16:45:00', read: false },
  { id: '6', fromId: '1', toId: '5', message: 'Hi Vikram! Congrats on your promotion at Amazon!', timestamp: '2025-07-17T09:15:00', read: true },
  { id: '7', fromId: '5', toId: '1', message: 'Thanks buddy! How are things at TCS?', timestamp: '2025-07-17T09:30:00', read: true },
];

// Mock Chat Conversations
export const chatConversations: ChatConversation[] = [
  { id: '1', userId: '2', lastMessage: 'Great! Let me know if you need any help...', timestamp: '2025-07-18T10:40:00', unreadCount: 0 },
  { id: '2', userId: '3', lastMessage: 'Rohan, are you attending the alumni meet...', timestamp: '2025-07-18T14:20:00', unreadCount: 1 },
  { id: '3', userId: '4', lastMessage: 'Would love to catch up! Coffee this weekend?', timestamp: '2025-07-18T16:45:00', unreadCount: 1 },
  { id: '4', userId: '5', lastMessage: 'Thanks buddy! How are things at TCS?', timestamp: '2025-07-17T09:30:00', unreadCount: 0 },
];

// Mock Forum Posts
export const forumPosts: ForumPost[] = [
  { id: '1', title: 'Best resources to learn System Design?', content: 'I am preparing for senior engineer interviews. Can someone suggest good resources for system design?', author: 'Priya Menon', authorId: '2', category: 'Career', tags: ['system-design', 'interviews', 'career-advice'], createdAt: '2025-07-15T08:30:00', upvotes: 24, comments: 12, isResolved: false },
  { id: '2', title: 'Alumni Meetup in Seattle - Who is in?', content: 'Planning a casual meetup for DSCE alumni in Seattle area. Comment if interested!', author: 'Vikram Singh', authorId: '5', category: 'Events', tags: ['meetup', 'seattle', 'networking'], createdAt: '2025-07-16T12:00:00', upvotes: 18, comments: 8, isResolved: false },
  { id: '3', title: 'How to transition from Service to Product companies?', content: 'I have 3 years of experience in a service company. Looking for tips to switch to product-based companies.', author: 'Anonymous', authorId: '8', category: 'Career', tags: ['career-transition', 'product-companies'], createdAt: '2025-07-14T16:20:00', upvotes: 42, comments: 19, isResolved: true },
  { id: '4', title: 'DSCE Hostel Days - Share your memories!', content: 'Missing those hostel days! Share your favorite memories from DSCE campus life.', author: 'Rohan Sharma', authorId: '1', category: 'General', tags: ['memories', 'campus-life', 'nostalgia'], createdAt: '2025-07-13T10:15:00', upvotes: 67, comments: 34, isResolved: false },
  { id: '5', title: 'Freelancing vs Full-time Job - Your experiences?', content: 'Thinking about going freelance. Would love to hear from alumni who made this transition.', author: 'Karthik Rao', authorId: '9', category: 'Career', tags: ['freelancing', 'career-advice'], createdAt: '2025-07-17T14:40:00', upvotes: 31, comments: 15, isResolved: false },
];

// Mock Mentors
export const mentors: Mentor[] = [
  { id: '1', userId: '3', expertise: ['System Design', 'Distributed Systems', 'Backend Engineering'], experience: '8 years at Microsoft', availability: 'Weekends', sessionsCompleted: 45, rating: 4.8, bio: 'Happy to help with system design interviews and career guidance' },
  { id: '2', userId: '4', expertise: ['Frontend Development', 'UI/UX Design', 'React'], experience: '6 years at Google', availability: 'Weekday evenings', sessionsCompleted: 32, rating: 4.9, bio: 'Passionate about mentoring aspiring frontend engineers' },
  { id: '3', userId: '5', expertise: ['Java', 'Spring Boot', 'Microservices', 'Leadership'], experience: '9 years at Amazon', availability: 'Flexible', sessionsCompleted: 67, rating: 4.7, bio: 'Helping engineers grow technically and professionally' },
  { id: '4', userId: '10', expertise: ['UI/UX Design', 'Creative Coding', 'Design Systems'], experience: '7 years at Adobe', availability: 'Weekends', sessionsCompleted: 28, rating: 4.9, bio: 'Bridging the gap between design and development' },
];

// Mock Notifications
export const notifications: Notification[] = [
  { id: '1', title: 'New Event', message: 'Cloud Computing Workshop on Aug 20. Register now!', type: 'event', timestamp: '2025-07-18T09:00:00', read: false, actionUrl: '/events/2' },
  { id: '2', title: 'New Message', message: 'Arjun Reddy sent you a message', type: 'message', timestamp: '2025-07-18T14:20:00', read: false, actionUrl: '/messages' },
  { id: '3', title: 'Job Match', message: 'New job posting matches your profile: Frontend Engineer at Google', type: 'job', timestamp: '2025-07-18T11:30:00', read: false, actionUrl: '/jobs/1' },
  { id: '4', title: 'Connection Request', message: 'Sneha Patel wants to connect with you', type: 'connection', timestamp: '2025-07-17T16:45:00', read: true },
  { id: '5', title: 'Announcement', message: 'DSCE Annual Alumni Meet 2025 registrations are now open!', type: 'announcement', timestamp: '2025-07-17T10:00:00', read: true, actionUrl: '/events/1' },
  { id: '6', title: 'Event Reminder', message: 'Career Fair 2025 is tomorrow! Don\'t forget to bring your resume.', type: 'event', timestamp: '2025-07-16T18:00:00', read: true },
];

// Current logged-in user (mock)
export const currentUser: User = users[0]; // Rohan Sharma

// Helper function to get user by ID
export const getUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
};

// Helper function to get messages for a conversation
export const getConversationMessages = (userId: string): Message[] => {
  return messages.filter(msg => 
    (msg.fromId === currentUser.id && msg.toId === userId) ||
    (msg.fromId === userId && msg.toId === currentUser.id)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
};