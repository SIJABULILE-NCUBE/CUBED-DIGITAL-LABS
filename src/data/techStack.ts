export interface Tech {
  id: string;
  label: string;
  color: string;
}

// Technologies available for client projects — not necessarily all used on this specific site.
export const techStack: Tech[] = [
  { id: "html", label: "HTML5", color: "#E34F26" },
  { id: "css", label: "Tailwind CSS", color: "#06B6D4" },
  { id: "js", label: "JavaScript", color: "#F7DF1E" },
  { id: "ts", label: "TypeScript", color: "#3178C6" },
  { id: "react", label: "React", color: "#61DAFB" },
  { id: "nextjs", label: "Next.js", color: "#F8FAFC" },
  { id: "node", label: "Node.js", color: "#8CC84B" },
  { id: "sql", label: "SQL", color: "#2563EB" },
  { id: "vite", label: "Vite", color: "#8B5CF6" },
];
