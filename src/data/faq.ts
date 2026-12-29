import type { FaqCategory } from "@/types";
import { HIGHLIGHTS_HREF, SUMMIT_EMAIL } from "@/data/site";

export const faqCategories: FaqCategory[] = [
  {
    icon: "pin",
    title: "About the Summit",
    questions: [
      {
        question: "What is the GCC Leadership Summit 2027?",
        answers: [
          {
            text: "A three-day residential leadership experience for GCC leaders, hosted by BOT Consulting. It offers honest conversations about real business challenges and space to step back from everyday execution. The theme is “Leading What’s Next, Together.”",
          },
        ],
      },
      {
        question: "When and where is it?",
        answers: [
          {
            text: "19–21 February 2027 at YAAN Wellness Retreat Resort, Udaipur, Rajasthan, India.",
          },
        ],
      },
      {
        question: "Why is BOT hosting it?",
        answers: [
          {
            text: "Growth brings opportunity and complexity. The question is no longer only how fast your GCC can grow, but whether your leaders are ready to lead what comes next. The Summit is BOT’s investment in stronger leaders, stronger teams and more capable GCCs.",
          },
        ],
      },
      {
        question: "Has the Summit happened before?",
        answers: [
          {
            text: "Yes. Last year, 47 senior leaders from BOT and our partner ecosystem, including Hakkoda, Cloudsmith, Stridepath, Caylent and Cloud for Good, met to sharpen strategic alignment through roadmap planning. They turned enterprise challenges into disciplined action. The 2027 Summit builds on that foundation with a focus on developing GCC leaders.",
          },
          {
            text: "Watch the 2026 recap video",
            href: HIGHLIGHTS_HREF,
          },
        ],
      },
      {
        question: "What will I leave with?",
        answers: [
          {
            text: "Three things: Clarity, Ownership and Connections.",
          },
          {
            label: "Clarity",
            text: "Clarity on what your leaders and teams need next.",
          },
          {
            label: "Ownership",
            text: "Ownership of the commitments you make.",
          },
          {
            label: "Connections",
            text: "Connections with peers you can call on after the event.",
          },
        ],
      },
    ],
  },
  {
    icon: "check",
    title: "Who attends, invitations and RSVP",
    questions: [
      {
        question: "Who is the Summit for?",
        answers: [
          {
            text: "About 50 senior leaders, by invitation only.",
          },
        ],
      },
      {
        question: "I have not been invited. Can I attend?",
        answers: [
          {
            text: "Attendance is by invitation. If you would like to be considered, speak to your BOT relationship representative or write to the Summit team below. The Summit team confirms all attendance.",
          },
          {
            text: SUMMIT_EMAIL,
            href: `mailto:${SUMMIT_EMAIL}`,
          },
        ],
      },
      {
        question: "How do I confirm my place?",
        answers: [
          {
            text: "Use the RSVP form linked in your invitation.",
          },
        ],
      },
      {
        question: "What will the RSVP form ask?",
        answers: [
          {
            text: "Your contact details, travel information, arrival and departure dates, dietary requirements and any other details needed to coordinate your visit.",
          },
        ],
      },
      {
        question: "Can I change my RSVP?",
        answers: [
          {
            text: "Yes. If your plans change after you submit, contact the Summit team at partnersummit@botconsulting.io.",
          },
        ],
      },
      {
        question: "Can I nominate a colleague, or send someone in my place?",
        answers: [
          {
            text: "Talk to your BOT relationship representative about nominations and availability. Attendance is subject to confirmation by the Summit team.",
          },
        ],
      },
    ],
  },
  {
    icon: "session",
    title: "Programme and the five leadership tracks",
    questions: [
      {
        question: "What happens over the three days?",
        answers: [
          {
            text: "A mix of hands-on workshops, GCC immersion exercises, a keynote, conversations and peer roundtables. The programme also includes Giving Back with Śrī, a cultural evening and awards. The aim is practical learning you can apply when you are back at work.",
          },
        ],
      },
      {
        question: "What are the five leadership tracks?",
        answers: [
          {
            label: "1. Situational Leadership®",
            text: "Diagnose what each team member needs to succeed, provide the right mix of direction and support, and adapt your leadership style as individuals grow.",
          },
          {
            label: "2. CliftonStrengths® (from Gallup)",
            text: "Learn how you can help managers and teams appreciate the unique strengths of others.",
          },
          {
            label: "3. Consulting Mindset, Stakeholder Influence and Ownership",
            text: "Think like an advisor and own outcomes.",
          },
          {
            label: "4. Leading Teams in the AI Era",
            text: "Rethink roles and ways of working, keeping human judgement at the centre.",
          },
          {
            label: "5. Talent Development and Leadership Pipeline",
            text: "Prepare the leaders your GCC will need tomorrow.",
          },
        ],
      },
      {
        question: "Is there preparation before the Summit?",
        answers: [
          {
            text: "Yes. Participants receive preparation instructions ahead of the event. The Summit includes pre-work, the CliftonStrengths Assessment and the Situational Leadership Workshop.",
          },
        ],
      },
      {
        question: "Where can I see the schedule?",
        answers: [
          {
            text: "The Itinerary page shows the programme outline. Confirmed attendees receive session timings and participation details early in January 2027.",
          },
          {
            text: "View the Itinerary",
            href: "/itinerary",
          },
        ],
      },
      {
        question: "Who will lead the sessions?",
        answers: [
          {
            text: "The line of speakers will be announced soon. We are striving to bring world-class trainers and concepts for building the Leadership Pipeline.",
          },
        ],
      },
      {
        question: "What will I take back to my organisation?",
        answers: [
          {
            text: "You leave with a written plan and commitments you can revisit after the event, linked to your own leadership priorities.",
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
            text: "The Summit will take place at YAAN Wellness Retreat Resort, Udaipur, Rajasthan, India.",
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
        answers: [{ text: "The GCC Leadership Summit will be hosted at YAAN Wellness Retreat Resort, Udaipur, Rajasthan, India." }],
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
