export type UserRole = "seeker" | "helper" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  totalDonated: number;
  peopleHelped: number;
}

export interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: "medical" | "financial" | "disaster" | "education" | "emergency";
  seekerId: string;
  seekerName: string;
  goalAmount: number;
  raisedAmount: number;
  status: "pending" | "active" | "completed";
  urgency: "low" | "medium" | "high" | "critical";
  location: string;
  createdAt: string;
  imageUrl?: string;
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  requestId: string;
  requestTitle: string;
  amount: number;
  date: string;
  message?: string;
}

export interface Notification {
  id: string;
  type: "donation" | "request_update" | "message" | "approval";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export const mockRequests: HelpRequest[] = [
  {
    id: "1",
    title: "Emergency Surgery for My Daughter",
    description: "My 8-year-old daughter needs an urgent heart surgery. We cannot afford the medical bills and need help from kind-hearted people.",
    category: "medical",
    seekerId: "s1",
    seekerName: "Amara Johnson",
    goalAmount: 15000,
    raisedAmount: 8750,
    status: "active",
    urgency: "critical",
    location: "Lagos, Nigeria",
    createdAt: "2026-03-28",
  },
  {
    id: "2",
    title: "Rebuilding After the Flood",
    description: "Our home was completely destroyed in the recent floods. We need support to rebuild and provide shelter for our family of 5.",
    category: "disaster",
    seekerId: "s2",
    seekerName: "Carlos Mendez",
    goalAmount: 10000,
    raisedAmount: 4200,
    status: "active",
    urgency: "high",
    location: "Manila, Philippines",
    createdAt: "2026-03-30",
  },
  {
    id: "3",
    title: "School Fees for Orphaned Children",
    description: "Raising funds to pay school fees for 12 orphaned children in our community for the upcoming academic year.",
    category: "education",
    seekerId: "s3",
    seekerName: "Grace Okafor",
    goalAmount: 5000,
    raisedAmount: 3800,
    status: "active",
    urgency: "medium",
    location: "Nairobi, Kenya",
    createdAt: "2026-04-01",
  },
  {
    id: "4",
    title: "Rent Assistance After Job Loss",
    description: "Lost my job due to company downsizing. Need help covering 3 months of rent while I search for new employment.",
    category: "financial",
    seekerId: "s4",
    seekerName: "David Park",
    goalAmount: 3600,
    raisedAmount: 1200,
    status: "active",
    urgency: "high",
    location: "Seoul, South Korea",
    createdAt: "2026-04-02",
  },
  {
    id: "5",
    title: "Medical Equipment for Rural Clinic",
    description: "Our rural clinic serves over 2,000 patients but lacks basic medical equipment. Help us provide better healthcare.",
    category: "medical",
    seekerId: "s5",
    seekerName: "Dr. Fatima Al-Rashid",
    goalAmount: 20000,
    raisedAmount: 12500,
    status: "active",
    urgency: "medium",
    location: "Amman, Jordan",
    createdAt: "2026-03-25",
  },
  {
    id: "6",
    title: "Emergency Food Supply for Community",
    description: "Our village is facing a severe food shortage due to drought. We need emergency food supplies for 50 families.",
    category: "emergency",
    seekerId: "s6",
    seekerName: "Ibrahim Diallo",
    goalAmount: 8000,
    raisedAmount: 8000,
    status: "completed",
    urgency: "critical",
    location: "Dakar, Senegal",
    createdAt: "2026-03-15",
  },
];

export const mockDonations: Donation[] = [
  { id: "d1", donorId: "h1", donorName: "Sarah Chen", requestId: "1", requestTitle: "Emergency Surgery for My Daughter", amount: 500, date: "2026-04-03", message: "Praying for your daughter's recovery!" },
  { id: "d2", donorId: "h1", donorName: "Sarah Chen", requestId: "3", requestTitle: "School Fees for Orphaned Children", amount: 250, date: "2026-04-02", message: "Education changes lives!" },
  { id: "d3", donorId: "h2", donorName: "Michael Brown", requestId: "2", requestTitle: "Rebuilding After the Flood", amount: 1000, date: "2026-04-01" },
  { id: "d4", donorId: "h1", donorName: "Sarah Chen", requestId: "5", requestTitle: "Medical Equipment for Rural Clinic", amount: 300, date: "2026-03-30" },
];

export const mockNotifications: Notification[] = [
  { id: "n1", type: "donation", title: "New Donation Received!", message: "Sarah Chen donated $500 to your request.", read: false, createdAt: "2026-04-05T10:30:00" },
  { id: "n2", type: "request_update", title: "Request Approved", message: "Your request 'Emergency Surgery' has been approved by admin.", read: false, createdAt: "2026-04-04T15:00:00" },
  { id: "n3", type: "message", title: "New Message", message: "You have a new message from Michael Brown.", read: true, createdAt: "2026-04-03T09:00:00" },
];

export const categoryColors: Record<string, string> = {
  medical: "bg-hope-rose/10 text-hope-rose",
  financial: "bg-hope-amber/10 text-hope-amber",
  disaster: "bg-destructive/10 text-destructive",
  education: "bg-hope-purple/10 text-hope-purple",
  emergency: "bg-hope-sky/10 text-hope-sky",
};

export const urgencyColors: Record<string, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-hope-amber/10 text-hope-amber",
  high: "bg-hope-rose/10 text-hope-rose",
  critical: "bg-destructive/10 text-destructive",
};
