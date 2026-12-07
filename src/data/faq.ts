import type { FaqCategory } from "@/types";
import { SUMMIT_EMAIL } from "@/data/site";

export const faqCategories: FaqCategory[] = [
  {
    icon: "pin",
    title: "About GCC Leadership Summit 2027",
    questions: [
      {
        question: "What is the GCC Leadership Summit?",
        answers: [
          {
            text: "The GCC Leadership Summit is BOT Consulting’s annual gathering dedicated to developing the leaders who build and run Global Capability Centres. It brings together senior GCC leaders, founders, partners, experienced industry voices and aspiring leaders for three days of learning, candid conversations and shared experiences.",
          },
          {
            text: "Through leadership sessions, fireside conversations and opportunities to learn from peers, the summit explores the capabilities required to lead growing GCCs.",
          },
          {
            text: "The summit is anchored in the theme “Leading What’s Next, Together.” It reflects BOT’s belief that building successful GCCs also means building the leaders who will lead them.",
          },
        ],
      },
      {
        question: "When and where is the Summit?",
        answers: [{ text: "19–21 February 2027 · Yaan, Udaipur, Rajasthan, India." }],
      },
      {
        question: "Who can attend?",
        answers: [
          {
            text: "The Summit is an invitation-led gathering for selected founders, partners, advisors, industry speakers, existing GCC leaders and aspiring leaders.",
          },
        ],
      },
      {
        question: "What is the theme of the Summit?",
        answers: [{ text: "Leading What's Next, Together." }],
      },
    ],
  },
  {
    icon: "check",
    title: "Invitation & RSVP",
    questions: [
      {
        question: "How do I confirm my presence?",
        answers: [
          {
            text: "Invited guests will receive an invitation with the RSVP instructions. Please use the confirmation link or details provided in your invitation.",
          },
        ],
      },
      {
        question: "Can I update my RSVP?",
        answers: [
          {
            text: "Yes. If your availability or travel plans change after submitting your RSVP, please contact the BOT Summit team.",
          },
        ],
      },
      {
        question: "What information will I need during RSVP?",
        answers: [
          {
            text: "The RSVP process may request your contact details, travel information, arrival and departure dates, dietary requirements and any other details needed to coordinate your visit.",
          },
        ],
      },
      {
        question: "Can I nominate someone from my organisation?",
        answers: [
          {
            text: "Please contact your BOT relationship representative to discuss nominations and availability. Attendance is subject to confirmation by the Summit team.",
          },
        ],
      },
    ],
  },
  {
    icon: "session",
    title: "Summit Programme & Sessions",
    questions: [
      {
        question: "What can I expect during the Summit?",
        answers: [
          {
            text: "The three-day programme will bring together industry perspectives, leadership conversations and focused learning across five areas: Situational Leadership®, CliftonStrengths® (from Gallup), Consulting Mindset, Stakeholder Influence & Ownership, Leading Teams in the AI Era, and Talent Development & Leadership Pipeline.",
          },
          {
            text: "The programme will also include opportunities to exchange experiences with fellow participants. The detailed schedule will be shared with confirmed attendees.",
          },
        ],
      },
      {
        question: "What are the five leadership development areas about?",
        answers: [
          {
            label: "Situational Leadership®",
            text: "Diagnose what each team member needs to succeed, provide the right mix of direction and support, and adapt your leadership style as individuals grow.",
          },
          {
            label: "CliftonStrengths® (from Gallup)",
            text: "Learn how you can help managers and teams appreciate the unique strengths of others.",
          },
          {
            label: "Consulting Mindset, Stakeholder Influence & Ownership",
            text: "Think like an advisor and own outcomes.",
          },
          {
            label: "Leading Teams in the AI Era",
            text: "Rethink roles and ways of working, keeping human judgement at the centre.",
          },
          {
            label: "Talent Development & Leadership Pipeline",
            text: "Prepare the leaders your GCC will need tomorrow.",
          },
        ],
      },
      {
        question: "Will there be any preparation before the Summit?",
        answers: [
          {
            text: "Participants will receive relevant information and preparation instructions ahead of the event.",
          },
        ],
      },
      {
        question: "Will I receive anything to take back to my organisation?",
        answers: [
          {
            text: "The Summit is designed to connect leadership learning with practical development priorities. Participants will work towards a written plan and commitments that can be revisited after the event.",
          },
        ],
      },
    ],
  },
  {
    icon: "plane",
    title: "Travel, Visa & Arrival",
    questions: [
      {
        question: "How should I plan my travel?",
        answers: [
          {
            text: "The Summit will take place at Yaan, Udaipur, Rajasthan, India.",
          },
          {
            text: "Confirmed attendees will receive travel guidance, including relevant arrival and departure information, ahead of the Summit.",
          },
        ],
      },
      {
        question: "Which airport should I fly into?",
        answers: [
          {
            text: "Udaipur is the destination for the Summit. Airport and onward travel guidance will be shared with confirmed attendees.",
          },
        ],
      },
      {
        question: "Will airport transfers be arranged?",
        answers: [
          {
            text: "Please refer to the travel information shared with your invitation or contact the Summit team for details about local transportation arrangements.",
          },
        ],
      },
      {
        question: "Can I arrive early or extend my stay?",
        answers: [
          {
            text: "Please contact the Summit team before making additional accommodation arrangements. They can guide you on the available arrangements outside the official Summit dates.",
          },
        ],
      },
      {
        question: "Do I need a visa?",
        answers: [
          {
            text: "Visa requirements depend on your nationality. Guests travelling internationally should check the applicable requirements in advance. If you need an invitation letter for your visa application, please contact the BOT Summit team.",
          },
        ],
      },
    ],
  },
  {
    icon: "luggage",
    title: "Before You Travel",
    questions: [
      {
        question: "What should I do before travelling?",
        answers: [
          {
            text: "Before your journey, make sure you have: a valid passport and visa, if required; confirmed travel tickets; your Summit invitation and confirmation details; accommodation and local travel information; any preparation material shared by the Summit team; and relevant travel documents saved digitally and offline.",
          },
        ],
      },
      {
        question: "What should I pack?",
        layout: "cols",
        answers: [
          { label: "Travel essentials", text: "Passport, identification, wallet and travel documents." },
          { label: "Electronics", text: "Phone, chargers, power bank and any devices required for your work or sessions." },
          {
            label: "Clothing",
            text: "Comfortable clothing suitable for the Summit programme and any specific dress-code guidance shared with attendees.",
          },
          { label: "Personal items", text: "Medication, toiletries and other personal essentials." },
        ],
      },
      {
        question: "What will the weather be like in Udaipur in February?",
        answers: [
          {
            text: "Please check the local forecast closer to your travel dates and pack accordingly.",
          },
        ],
      },
    ],
  },
  {
    icon: "bed",
    title: "Accommodation & Stay",
    questions: [
      {
        question: "Where will the Summit take place?",
        answers: [{ text: "The GCC Leadership Summit will be hosted at Yaan, Udaipur, Rajasthan, India." }],
      },
      {
        question: "Where will I stay?",
        answers: [{ text: "Accommodation details and arrangements will be communicated to confirmed attendees." }],
      },
      {
        question: "What is included with my Summit attendance?",
        answers: [
          {
            text: "Details about accommodation, meals, local transportation and other event arrangements will be shared directly with confirmed attendees.",
          },
        ],
      },
      {
        question: "Can dietary requirements be accommodated?",
        answers: [
          {
            text: "Please share any dietary requirements during RSVP so the team can review and coordinate accordingly.",
          },
        ],
      },
    ],
  },
  {
    icon: "calendar",
    title: "During the Summit",
    questions: [
      {
        question: "What should I expect from the three days?",
        answers: [
          {
            text: "The programme will bring together leadership perspectives, practical learning and opportunities to engage with founders, partners, industry voices and fellow GCC leaders.",
          },
          {
            text: "The detailed itinerary, session timings and participation information will be shared with confirmed attendees.",
          },
        ],
      },
      {
        question: "What is the dress code?",
        answers: [
          {
            text: "Dress-code guidance for the Summit and any evening or social events will be communicated with the detailed programme.",
          },
        ],
      },
      {
        question: "Will Wi-Fi be available at the venue?",
        answers: [
          {
            text: "Please refer to the venue and accommodation information shared with confirmed attendees for connectivity details.",
          },
        ],
      },
    ],
  },
  {
    icon: "clock",
    title: "After the Summit",
    questions: [
      {
        question: "Can I access the Summit material after the event?",
        answers: [
          {
            text: "Information about session resources and any post-event material will be shared with participants where applicable.",
          },
        ],
      },
      {
        question: "Will photographs and recordings be shared?",
        answers: [
          {
            text: "Details about event photographs, recordings and any shared content will be communicated during or after the Summit.",
          },
        ],
      },
    ],
  },
  {
    icon: "help",
    title: "Contact Us",
    questions: [
      {
        question: "Need help?",
        answers: [
          {
            text: "For questions about your invitation, RSVP, programme, travel or stay, please contact the BOT Summit team.",
          },
          {
            label: "Email",
            text: SUMMIT_EMAIL,
            href: `mailto:${SUMMIT_EMAIL}`,
          },
          { label: "Phone", text: "+91 92567 68903 | +91 85519 60354" },
          {
            label: "Website",
            text: "BOT Consulting",
            href: "https://www.botconsulting.io/",
          },
        ],
      },
    ],
  },
];
