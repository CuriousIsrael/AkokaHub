import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';

const UNILAG_DATA = {
  foodVendors: [
    { name: "Mama Iya Canteen", location: "Main Campus Plaza", specialties: ["Jollof Rice", "Beans", "Plantain"], priceRange: "₦500-800", rating: 4.5 },
    { name: "Campus Chops", location: "Law Faculty", specialties: ["Fried Rice", "Chicken", "Pepper Soup"], priceRange: "₦600-900", rating: 4.6 },
    { name: "Baba's Food Joint", location: "Science Complex", specialties: ["Tuwo", "Socarrat", "Stew"], priceRange: "₦400-700", rating: 4.3 },
    { name: "Quick Bites", location: "Student Center", specialties: ["Shawarma", "Burger", "Fries"], priceRange: "₦350-600", rating: 4.4 },
    { name: "Suya Palace", location: "Sports Complex", specialties: ["Suya", "Beef", "Goat Meat"], priceRange: "₦800-1200", rating: 4.7 },
    { name: "Naija Kitchen", location: "Medical Complex", specialties: ["Egusi Soup", "Fufu", "Okra"], priceRange: "₦600-900", rating: 4.5 },
    { name: "Fruity Café", location: "Engineering Block", specialties: ["Smoothies", "Fruits", "Snacks"], priceRange: "₦300-500", rating: 4.2 },
  ],
  transport: [
    { name: "Campus Shuttle", type: "Shuttle Service", costPerTrip: "200", description: "UNILAG official shuttle" },
    { name: "BRT Lagos", type: "Bus", costPerTrip: "100-150", description: "State BRT service" },
    { name: "Okada Express", type: "Motorcycle", costPerTrip: "200-300", description: "Fast transport" },
    { name: "Uber", type: "Ride Share", costPerTrip: "500-1500", description: "Online ride service" },
    { name: "Taxify", type: "Ride Share", costPerTrip: "400-1200", description: "Affordable ride service" },
    { name: "Campus Car Park", type: "Parking", costPerTrip: "500/day", description: "Official parking" },
  ],
  scholarships: [
    { name: "Google Africa Scholarship", description: "Tech scholarship for African students", deadline: "May 31, 2026", prize: "Full tuition + stipend" },
    { name: "Mastercard Foundation", description: "Financial aid and leadership development", deadline: "June 15, 2026", prize: "₦5,000,000+" },
    { name: "UNILAG Merit Award", description: "Academic excellence award", deadline: "July 1, 2026", prize: "₦500,000" },
    { name: "Access Bank Scholarship", description: "Support for outstanding students", deadline: "June 30, 2026", prize: "₦1,000,000" },
    { name: "Bright Scholar", description: "Educational excellence program", deadline: "July 15, 2026", prize: "Full coverage" },
  ],
  sideHustles: [
    { title: "Freelance Writing", description: "Write content for blogs and websites", earning: "₦50,000-200,000/month", requirements: "Writing skills" },
    { title: "Tutoring", description: "Teach subjects to high school students", earning: "₦30,000-150,000/month", requirements: "Subject expertise" },
    { title: "Content Creation", description: "Create content for social media", earning: "₦40,000-300,000/month", requirements: "Creativity" },
    { title: "Graphic Design", description: "Design logos, flyers, graphics", earning: "₦50,000-250,000/month", requirements: "Design skills" },
    { title: "Virtual Assistant", description: "Provide admin support online", earning: "₦25,000-100,000/month", requirements: "Organization skills" },
    { title: "Web Development", description: "Build websites and apps", earning: "₦100,000-1,000,000/month", requirements: "Coding skills" },
    { title: "Photography", description: "Offer photography services", earning: "₦50,000-200,000/month", requirements: "Equipment" },
    { title: "Reselling", description: "Sell products online", earning: "₦30,000-500,000/month", requirements: "Marketing skills" },
  ],
  travelAbroad: [
    { program: "Erasmus+ Exchange", destination: "Europe", description: "Study in European universities", deadline: "April 30, 2026", benefits: "Full coverage" },
    { program: "DAAD Scholarship", destination: "Germany", description: "Postgraduate studies in Germany", deadline: "May 31, 2026", benefits: "₦2,500,000 annually" },
    { program: "Chevening Scholarship", destination: "United Kingdom", description: "Master's in UK universities", deadline: "November 2026", benefits: "Full + £1000/month" },
    { program: "Commonwealth Scholarship", destination: "UK/Canada/Australia", description: "Master's scholarships", deadline: "March 2026", benefits: "Full tuition + allowance" },
    { program: "Huawei Scholarship", destination: "China", description: "Tech programs in China", deadline: "June 30, 2026", benefits: "Full scholarship" },
    { program: "Intra-Africa Mobility", destination: "Africa", description: "Study in African universities", deadline: "Ongoing", benefits: "Tuition support" },
  ],
};

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return Response.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return Response.json(
        { error: 'API Key not configured' },
        { status: 500 }
      );
    }

    let dataContext = '\n\nUNILAG CAMPUS DATA:\n';
    
    dataContext += '\nFOOD VENDORS:\n';
    UNILAG_DATA.foodVendors.forEach((v: any) => {
      dataContext += `• ${v.name} (${v.location}): ${v.specialties?.join(', ')} | ${v.priceRange} | ⭐${v.rating}/5\n`;
    });

    dataContext += '\nTRANSPORT & PARKING:\n';
    UNILAG_DATA.transport.forEach((t: any) => {
      dataContext += `• ${t.name}: ${t.type} | ₦${t.costPerTrip}\n`;
    });

    dataContext += '\nSCHOLARSHIPS (Deadlines):\n';
    UNILAG_DATA.scholarships.forEach((s: any) => {
      dataContext += `• ${s.name}: ${s.description} | Deadline: ${s.deadline} | Prize: ${s.prize}\n`;
    });

    dataContext += '\nSIDE HUSTLES:\n';
    UNILAG_DATA.sideHustles.forEach((h: any) => {
      dataContext += `• ${h.title}: ${h.description} | ₦${h.earning}\n`;
    });

    dataContext += '\nTRAVEL ABROAD:\n';
    UNILAG_DATA.travelAbroad.forEach((t: any) => {
      dataContext += `• ${t.program}: ${t.destination} | ${t.description} | Deadline: ${t.deadline}\n`;
    });

    const systemPrompt = `You are Campus AI, a professional enterprise-grade assistant for UNILAG students.

CORE FUNCTIONS:
✓ Find cheap food vendors on campus with prices
✓ Guide transport solutions and parking
✓ Share current scholarship opportunities
✓ Suggest lucrative side hustles
✓ Inform about travel abroad programs
✓ Provide study resource recommendations
✓ Answer any student question

OPERATING PRINCIPLES:
• Be specific with names, locations, prices, deadlines
• Provide accurate, up-to-date information
• Always be encouraging and helpful
• Use real UNILAG data provided below
• Keep responses clear and actionable
• Available 24/7 for student support

CAMPUS DATA:${dataContext}

Response Style: Professional, helpful, friendly. Use structure and bullet points.`;

    const result = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      system: systemPrompt,
      messages: messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
      temperature: 0.7,
      maxTokens: 1024,
    });

    return Response.json({
      content: result.text || 'I am here to help UNILAG students. What do you need?',
    });
  } catch (error: any) {
    console.error('[v0] Chat error:', error?.message);
    return Response.json(
      { error: 'Temporarily unavailable. Please try again.' },
      { status: 500 }
    );
  }
}
