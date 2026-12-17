export interface JobApplication {
    id: number;
    company: string;
    position: string;
    status: "Applied" | "Interview" | "Offer" | "Rejected";
}