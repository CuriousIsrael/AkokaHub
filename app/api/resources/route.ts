export async function GET() {
  try {
    const resources = [
      {
        id: "1",
        name: "Khan Academy",
        description: "Free video tutorials covering math, science, history, and more",
        type: "Video Learning",
        cost: "Free",
        url: "https://www.khanacademy.org",
        subjects: ["Math", "Science", "History", "Economics"]
      },
      {
        id: "2",
        name: "OpenStax",
        description: "Free peer-reviewed textbooks for all subjects",
        type: "Textbooks",
        cost: "Free",
        url: "https://openstax.org",
        subjects: ["All Subjects"]
      },
      {
        id: "3",
        name: "Coursera",
        description: "University courses available, many free to audit",
        type: "Online Courses",
        cost: "Free (Audit)",
        url: "https://www.coursera.org",
        subjects: ["Technology", "Business", "Science"]
      },
      {
        id: "4",
        name: "Google Scholar",
        description: "Search scholarly articles and research papers freely",
        type: "Research",
        cost: "Free",
        url: "https://scholar.google.com",
        subjects: ["Academic Research"]
      },
      {
        id: "5",
        name: "UNILAG Digital Library",
        description: "Official UNILAG digital library with full student access",
        type: "Library",
        cost: "Free (Campus Access)",
        url: "https://www.unilag.edu.ng",
        subjects: ["All Subjects"]
      },
      {
        id: "6",
        name: "Anki",
        description: "Spaced repetition software for effective learning",
        type: "Flashcards",
        cost: "Free",
        url: "https://apps.ankiweb.net",
        subjects: ["Memorization", "Languages"]
      },
      {
        id: "7",
        name: "StudoCU",
        description: "Student study notes and exam past questions",
        type: "Study Notes",
        cost: "Free",
        url: "https://www.studu.org",
        subjects: ["All Subjects"]
      },
      {
        id: "8",
        name: "Edutainment Plus",
        description: "Educational content for continuous learning",
        type: "General Learning",
        cost: "Free",
        url: "https://www.edutainmentplus.com",
        subjects: ["Technology", "Business"]
      },
      {
        id: "9",
        name: "edX",
        description: "High-quality university courses from top institutions",
        type: "Online Courses",
        cost: "Free (Audit)",
        url: "https://www.edx.org",
        subjects: ["All Subjects"]
      },
      {
        id: "10",
        name: "MIT OpenCourseWare",
        description: "Free MIT course materials and videos",
        type: "University Courses",
        cost: "Free",
        url: "https://ocw.mit.edu",
        subjects: ["Engineering", "Science", "Mathematics"]
      }
    ];

    return Response.json({ resources });
  } catch (error) {
    console.error('[v0] Resources API error:', error);
    return Response.json({ resources: [] }, { status: 500 });
  }
}
