export type BlogBlock =
  | { type: "paragraph"; text: string; lead?: string }
  | { type: "heading"; text: string }
  | { type: "ordered-list"; items: { title: string; body: string }[] }
  | { type: "unordered-list"; items: string[] }
  | { type: "key-points"; items: { title: string; body: string }[] }
  | { type: "flow"; steps: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaDescription: string;
  excerpt: string;
  category: string;
  categoryPill: string;
  subCategory: string;
  badge: string;
  readTime: string;
  date: string;
  image: string;
  featured?: boolean;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  blocks: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "website-not-generating-enquiries",
    slug: "website-not-generating-enquiries",
    title: "Your Website Gets Visitors. So Why Isn’t It Getting Enquiries?",
    primaryKeyword: "business website development",
    secondaryKeywords: [
      "custom website development",
      "website redesign",
      "lead generation",
    ],
    metaDescription:
      "Traffic without enquiries usually isn’t a traffic problem. Here’s where business websites lose visitors, and how to build one that turns interest into conversations.",
    excerpt:
      "Traffic without enquiries usually isn’t a traffic problem. Here’s where business websites lose visitors, and how to build one that turns interest into conversations.",
    category: "WEB DEVELOPMENT",
    categoryPill: "WEB DEVELOPMENT",
    subCategory: "BUSINESS WEBSITE DEVELOPMENT",
    badge: "WEB DEVELOPMENT • 4 MIN READ",
    readTime: "4 MIN READ",
    date: "DEC 2026",
    image: "/blogs/Blog 1 Website visitors but no enquiries@2x.png",
    featured: true,
    author: {
      name: "Smrkonova Team",
      role: "Web Strategy & Engineering",
      avatar: "/images/small-logo.svg",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Your analytics show people are arriving. A few hundred a week, maybe a few thousand. The ads are running. The SEO agency sends a monthly report full of green arrows.",
      },
      {
        type: "paragraph",
        text: "And the phone stays quiet.",
      },
      {
        type: "paragraph",
        text: "We hear this from founders and business owners all the time, and it’s often misunderstood. The usual instinct is to buy more traffic. But if the website can’t turn today’s visitors into conversations, more visitors just means more people leaving.",
      },
      {
        type: "paragraph",
        text: "Traffic went up. Revenue stayed flat. That isn’t a marketing problem. It’s a system problem.",
      },
      {
        type: "heading",
        text: "A website is not a brochure anymore",
      },
      {
        type: "paragraph",
        text: "For a long time, a business website was a digital copy of a printed brochure. Who we are. What we do. Contact us.",
      },
      {
        type: "paragraph",
        text: "Your customers decide differently now. Before they call, they compare. They read reviews, look at your work, check how you explain your process, and judge whether you understand their problem. Your website is often their first conversation with your business, and you’re not in the room for it.",
      },
      {
        type: "paragraph",
        text: "So the question isn’t Does our website look good? It’s Does our website help the right person take the next step?",
      },
      {
        type: "heading",
        text: "Five places visitors quietly leave",
      },
      {
        type: "ordered-list",
        items: [
          {
            title: "The first screen talks about you, not them.",
            body: "A line like Welcome to XYZ, a leading company since 2005 tells a visitor nothing about whether you can solve their problem. Lead with the outcome they’re looking for.",
          },
          {
            title: "There’s no clear next step.",
            body: "A single Contact Us link in the footer asks a lot. Visitors arrive at different stages. Some want to book a call. Some want a price range. Some want to see work like theirs first. Give each of them a path.",
          },
          {
            title: "Forms ask for too much, too soon.",
            body: "Every extra field is another reason to stop. Ask for what you need to start the conversation, and nothing more.",
          },
          {
            title: "It’s slow, especially on mobile.",
            body: "A lot of your traffic is probably on a phone, often on a patchy connection. If a page takes too long to load, they’re gone before they see your message.",
          },
          {
            title: "Enquiries go nowhere.",
            body: "You can’t see this one from the outside. A form is filled in, an email lands in a shared inbox, and nobody follows up for two days. The leads came in, but sales never saw them.",
          },
        ],
      },
      {
        type: "heading",
        text: "What an enquiry-ready website actually needs",
      },
      {
        type: "key-points",
        items: [
          {
            title: "Clear positioning.",
            body: "Within a few seconds, a visitor should know what you do, who it’s for, and why it matters to them.",
          },
          {
            title: "Proof that feels relevant.",
            body: "Case studies, project examples and reviews from businesses like theirs. People trust what they can see.",
          },
          {
            title: "Thoughtful user journeys.",
            body: "Pages that answer the questions customers ask, in the order they ask them.",
          },
          {
            title: "Speed on every device.",
            body: "Loading quickly on desktop, tablet and mobile isn’t a technical extra. Without it, you don’t get considered at all.",
          },
          {
            title: "Connected lead capture.",
            body: "Forms, WhatsApp, booking tools and calls should all flow into a CRM, so every enquiry is tracked, assigned and followed up.",
          },
          {
            title: "Measurement.",
            body: "If you can’t see where visitors drop off, you’re guessing. Analytics should show which pages create enquiries and which ones lose them.",
          },
        ],
      },
      {
        type: "heading",
        text: "Start with the business, not the design",
      },
      {
        type: "paragraph",
        text: "When a website isn’t converting, the temptation is to redesign it with new colours, a new layout and new animations. Sometimes that helps. Often it just produces a better-looking version of the same problem.",
      },
      {
        type: "paragraph",
        text: "At Smrkonova, every website project starts with questions, not screens. Who are your customers? What do they need to believe before they contact you? What happens to an enquiry after it arrives? We only start designing once those answers are clear.",
      },
      {
        type: "paragraph",
        text: "That’s how a website stops being a page you own and becomes a system that works for you.",
      },
      {
        type: "heading",
        text: "A quick self-check",
      },
      {
        type: "paragraph",
        text: "Open your website on your phone and ask:",
      },
      {
        type: "unordered-list",
        items: [
          "Can I tell what this business does in five seconds?",
          "Is there an obvious next step on this page?",
          "Would I fill in this form?",
          "If I did, would anyone reply today?",
        ],
      },
      {
        type: "paragraph",
        text: "If any answer is not really, the fix might be smaller than you think. It could also be a sign that the website was built as a project rather than as a system.",
      },
      {
        type: "paragraph",
        text: "Every business grows differently. Your website should too. If your website gets attention but not enquiries, let’s talk about what’s happening between the visit and the conversation.",
      },
    ],
  },
  {
    id: "template-vs-custom-website",
    slug: "template-vs-custom-website",
    title: "Template or Custom Website? An Honest Guide for Growing Businesses",
    primaryKeyword: "custom website development",
    secondaryKeywords: [
      "website development company",
      "custom web solutions",
      "scalable web applications",
    ],
    metaDescription:
      "Templates are quick to launch. Custom websites are built around your business. Here’s how to decide which fits where your business is today, and where it’s going.",
    excerpt:
      "Templates are quick to launch. Custom websites are built around your business. Here’s how to decide which fits where your business is today, and where it’s going.",
    category: "WEB DEVELOPMENT",
    categoryPill: "WEB DEVELOPMENT",
    subCategory: "CUSTOM WEBSITE DEVELOPMENT",
    badge: "WEB DEVELOPMENT • 5 MIN READ",
    readTime: "5 MIN READ",
    date: "DEC 2026",
    image: "/blogs/Blog 2 Template or custom website@1x.png",
    author: {
      name: "Smrkonova Team",
      role: "Web Strategy & Engineering",
      avatar: "/images/small-logo.svg",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Ask ten people whether you should use a template or build a custom website and you’ll get ten confident answers. Most of them will be about price.",
      },
      {
        type: "paragraph",
        text: "Price matters. But it’s the wrong place to start. The better question is: what does your website need to do for your business over the next three to five years?",
      },
      {
        type: "heading",
        text: "What a template does well",
      },
      {
        type: "paragraph",
        text: "To be fair, templates aren’t bad. For some businesses, they’re the right choice.",
      },
      {
        type: "paragraph",
        text: "A template makes sense when you need to be online quickly, your offering is simple, and your website’s main job is to show you exist. Think of a new consultant, a small local service, or a business testing an idea before investing further. Platforms like WordPress and Shopify have made this easier than ever.",
      },
      {
        type: "paragraph",
        text: "If that’s you, a well-chosen template with clear content will serve you well for a while.",
      },
      {
        type: "heading",
        text: "Where templates start to hold you back",
      },
      {
        type: "paragraph",
        text: "The trouble usually appears as the business grows.",
      },
      {
        type: "key-points",
        items: [
          {
            title: "You start bending the business to fit the website.",
            body: "The template has a fixed structure, so your services, products and customer journeys get squeezed into sections designed for someone else.",
          },
          {
            title: "Plugins pile up.",
            body: "Booking? Add a plugin. Membership? Another plugin. Multiple languages? Another. Each one adds weight, adds security risk, and is one more thing that can break during an update.",
          },
          {
            title: "Speed suffers.",
            body: "Templates are built to suit everyone, so they carry code for features you’ll never use.",
          },
          {
            title: "You look like everyone else.",
            body: "When a competitor uses the same theme, your first impression is borrowed.",
          },
          {
            title: "Integration gets hard.",
            body: "Connecting your CRM, ERP, WhatsApp, payment gateway or internal tools turns into a series of workarounds.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "None of this happens on day one. It builds up quietly, until the website that was meant to save time starts costing it.",
      },
      {
        type: "heading",
        text: "What custom really means",
      },
      {
        type: "paragraph",
        text: "People often think custom means expensive design with fancy animations. That’s not the point.",
      },
      {
        type: "paragraph",
        text: "A custom website is built outward from your business goals:",
      },
      {
        type: "flow",
        steps: [
          "Business goals",
          "Research",
          "UX design",
          "UI design",
          "Development",
          "Testing",
          "Launch",
          "Growth",
        ],
      },
      {
        type: "paragraph",
        text: "Every page exists for a reason. Every feature is there because a customer or a team member needs it. And the foundation can handle what comes next: new services, new locations, new products, a customer portal, an app.",
      },
      {
        type: "paragraph",
        text: "It can still be easy to manage. A good custom build includes a CMS, such as WordPress, Sanity, Shopify or a custom one, so your team can update content, images and blogs without waiting on a developer.",
      },
      {
        type: "heading",
        text: "A simple way to decide",
      },
      {
        type: "table",
        headers: [
          "Question",
          "A template may be enough",
          "Custom is worth considering",
        ],
        rows: [
          [
            "How complex is what you sell?",
            "One or two simple offerings",
            "Several services, products, locations or audiences",
          ],
          [
            "What does the website need to do?",
            "Inform and collect basic enquiries",
            "Bookings, logins, dashboards, payments, catalogues",
          ],
          [
            "Does it connect to other tools?",
            "Rarely",
            "CRM, ERP, WhatsApp, payments, shipping, analytics",
          ],
          [
            "How much does differentiation matter?",
            "Not much",
            "Your brand and experience set you apart",
          ],
          [
            "Where will you be in three years?",
            "Roughly where you are now",
            "Significantly bigger",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "If most of your answers fall in the right-hand column, you’ll probably end up rebuilding a template later. Building it right once usually costs less than building it twice.",
      },
      {
        type: "heading",
        text: "The middle path",
      },
      {
        type: "paragraph",
        text: "It isn’t always one or the other. Some businesses start with a strong, well-structured site on a flexible platform, then add custom features as their needs become clear. Two common examples are Shopify with custom integrations and a headless CMS with a custom frontend.",
      },
      {
        type: "paragraph",
        text: "What matters is that someone thinks about the architecture early, so a quick decision today doesn’t limit you tomorrow.",
      },
      {
        type: "heading",
        text: "What we ask before recommending either",
      },
      {
        type: "paragraph",
        text: "When businesses come to Smrkonova, we don’t start by quoting for a website. We ask:",
      },
      {
        type: "unordered-list",
        items: [
          "What should a visitor be able to do on this site?",
          "What happens to their information after they do it?",
          "Which tools does your team already use?",
          "What do you plan to add in the next two years?",
        ],
      },
      {
        type: "paragraph",
        text: "Sometimes the honest answer is a lean, well-built site. Sometimes it’s a full platform. Either way, the recommendation comes from your business, not from our service list.",
      },
      {
        type: "paragraph",
        text: "Every business is different. Your website should be too.",
      },
    ],
  },
  {
    id: "hospital-patient-journey-digital",
    slug: "hospital-patient-journey-digital",
    title: "Where Does Your Hospital Lose Patients? Mapping the New Patient Journey",
    primaryKeyword: "healthcare website development",
    secondaryKeywords: [
      "hospital website design",
      "clinic website development",
      "patient management system",
      "healthcare CRM",
      "WhatsApp automation",
    ],
    metaDescription:
      "Patients now search, compare and book before they ever speak to your reception desk. Here’s the modern patient journey, and where hospitals and clinics quietly lose people.",
    excerpt:
      "Patients now search, compare and book before they ever speak to your reception desk. Here’s the modern patient journey, and where hospitals and clinics quietly lose people.",
    category: "HEALTHCARE TECH",
    categoryPill: "HEALTHCARE TECH",
    subCategory: "HEALTHCARE WEBSITE DEVELOPMENT",
    badge: "HEALTHCARE TECH • 5 MIN READ",
    readTime: "5 MIN READ",
    date: "DEC 2026",
    image: "/blogs/Blog 3 Where hospitals lose patients@2x.png",
    author: {
      name: "Smrkonova Team",
      role: "Healthcare Systems & Strategy",
      avatar: "/images/small-logo.svg",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Patients no longer walk into hospitals first. They search.",
      },
      {
        type: "paragraph",
        text: "Someone feels unwell, or a parent notices something worrying, and the first thing they reach for is a phone. They look up symptoms, then specialists, then nearby hospitals. They read reviews. They open two or three websites. They try to book.",
      },
      {
        type: "paragraph",
        text: "By the time they speak to your reception desk, they’ve already made most of their decision. Some never call at all.",
      },
      {
        type: "heading",
        text: "The journey has moved online",
      },
      {
        type: "paragraph",
        text: "Online consultations, digital appointment booking, WhatsApp messages, AI-powered search and Google reviews are now a normal part of choosing a healthcare provider. Patients compare hospitals the way they compare anything important: carefully, and on their phone.",
      },
      {
        type: "paragraph",
        text: "That means the patient experience no longer starts at the front door. It starts with a search result.",
      },
      {
        type: "heading",
        text: "The new patient journey",
      },
      {
        type: "paragraph",
        text: "For most patients today, the path looks like this:",
      },
      {
        type: "flow",
        steps: [
          "Feels unwell",
          "Google search",
          "Reads reviews",
          "Visits website",
          "Books appointment",
          "WhatsApp reminder",
          "Hospital visit",
          "Follow-up care",
          "Leaves a review",
        ],
      },
      {
        type: "paragraph",
        text: "At every arrow, a patient can either carry on or leave. So the question worth asking is simple: where does your hospital lose patients?",
      },
      {
        type: "heading",
        text: "Ten common gaps",
      },
      {
        type: "ordered-list",
        items: [
          {
            title: "Booking is difficult.",
            body: "The website says to call, the line is busy, and the patient books somewhere else.",
          },
          {
            title: "The website looks outdated.",
            body: "Fair or not, patients often read an old website as a sign of an old hospital.",
          },
          {
            title: "Doctors don’t show up on Google.",
            body: "People search for specialists by name and speciality. If your doctors aren’t visible, someone else’s are.",
          },
          {
            title: "No reminders.",
            body: "Without WhatsApp or SMS reminders, more appointments get missed.",
          },
          {
            title: "No retention.",
            body: "After treatment, there’s no follow-up, no check-in and no reason to come back.",
          },
          {
            title: "Departments work separately.",
            body: "Patient information sits in different places, and the patient can tell.",
          },
          {
            title: "Marketing is only ads.",
            body: "Ads bring attention. Trust brings patients.",
          },
          {
            title: "Reviews go unmanaged.",
            body: "A few unanswered negative reviews can outweigh years of good care.",
          },
          {
            title: "No healthcare brand.",
            body: "Without a clear identity, a hospital is just another name on a map.",
          },
          {
            title: "No analytics.",
            body: "Without data, nobody knows which campaigns, pages or doctors bring patients in.",
          },
        ],
      },
      {
        type: "heading",
        text: "The biggest mistake",
      },
      {
        type: "paragraph",
        text: "Most hospitals invest heavily in better equipment, better doctors and better buildings. All of that matters.",
      },
      {
        type: "paragraph",
        text: "But many forget about the patient experience around the care itself. The problem usually isn’t the medicine. It’s the digital journey before and after treatment.",
      },
      {
        type: "heading",
        text: "Think in systems, not services",
      },
      {
        type: "paragraph",
        text: "Fixing one gap at a time often creates new ones. You get a new website without a booking system, a booking system that doesn’t send reminders, or reminders with no CRM to track follow-ups.",
      },
      {
        type: "paragraph",
        text: "A better approach is to treat the patient journey as one connected system:",
      },
      {
        type: "flow",
        steps: [
          "Brand",
          "Website",
          "SEO",
          "Appointment booking",
          "CRM",
          "Patient portal",
          "Mobile app",
          "Marketing",
          "Analytics",
          "Growth",
        ],
      },
      {
        type: "paragraph",
        text: "When these pieces work together, a patient can find a doctor, book quickly, get a WhatsApp reminder, receive follow-up care and leave a review, all without your team stitching it together by hand.",
      },
      {
        type: "heading",
        text: "Where to start",
      },
      {
        type: "paragraph",
        text: "You don’t have to build everything at once. Start by walking the journey yourself:",
      },
      {
        type: "unordered-list",
        items: [
          "Search for your speciality in your city. Where do you appear?",
          "Try booking an appointment on your phone. How many steps does it take?",
          "Look at your last 20 Google reviews. Have they been answered?",
          "Ask your team what happens to a patient after discharge.",
        ],
      },
      {
        type: "paragraph",
        text: "The answers will show you where to invest first.",
      },
      {
        type: "paragraph",
        text: "At Smrkonova, we work with hospitals, clinics, diagnostic labs and healthcare startups to build connected systems: websites, booking platforms, patient portals, CRMs, WhatsApp automation and the marketing around them. Every project starts by understanding how your patients actually move through your care.",
      },
      {
        type: "paragraph",
        text: "Every patient deserves a better digital experience. Let’s build it together.",
      },
    ],
  },
  {
    id: "disconnected-digital-systems-cost",
    slug: "disconnected-digital-systems-cost",
    title: "Busy, But Not Growing: The Hidden Cost of Disconnected Digital Tools",
    primaryKeyword: "digital growth systems",
    secondaryKeywords: [
      "business automation",
      "CRM integration",
      "digital transformation",
      "workflow automation",
    ],
    metaDescription:
      "When branding, website, marketing and software are handled separately, businesses look busy but struggle to grow. Here’s why connected systems matter more than adding services.",
    excerpt:
      "When branding, website, marketing and software are handled separately, businesses look busy but struggle to grow. Here’s why connected systems matter more than adding services.",
    category: "GROWTH SYSTEMS",
    categoryPill: "GROWTH SYSTEMS",
    subCategory: "DIGITAL GROWTH SYSTEMS",
    badge: "GROWTH SYSTEMS • 5 MIN READ",
    readTime: "5 MIN READ",
    date: "DEC 2026",
    image: "/blogs/Blog 4 Busy but not growing@2x.png",
    author: {
      name: "Smrkonova Team",
      role: "Automation & Digital Systems",
      avatar: "/images/small-logo.svg",
    },
    blocks: [
      {
        type: "paragraph",
        text: "The designer says the design is done. The developer says the website is live. The marketer says the campaign is running.",
      },
      {
        type: "paragraph",
        text: "Everyone has done their job. So why isn’t the business growing?",
      },
      {
        type: "heading",
        text: "Everything is moving. Nothing is growing.",
      },
      {
        type: "paragraph",
        text: "We see this pattern in every industry. A business hires one company for branding, another for the website, a third for marketing, and maybe a freelancer for the CRM. Each one delivers. Each one solves part of the problem.",
      },
      {
        type: "paragraph",
        text: "The business is left in the middle, trying to connect it all.",
      },
      {
        type: "paragraph",
        text: "The signs are familiar:",
      },
      {
        type: "unordered-list",
        items: [
          "A campaign launches, and nobody tracks what happens next.",
          "Leads come in, and sales never sees them.",
          "Data gets collected, and the insights get lost along the way.",
          "Ads are running, and nobody knows which ones work.",
          "Reports get made, and decisions never change.",
          "Teams work hard, but not together.",
        ],
      },
      {
        type: "paragraph",
        text: "From the outside, it looks busy. On the inside, it’s broken.",
      },
      {
        type: "heading",
        text: "Why this happens",
      },
      {
        type: "paragraph",
        text: "It usually isn’t any one person’s fault. It happens because each piece was bought as a separate service, with its own brief and its own goal.",
      },
      {
        type: "paragraph",
        text: "The website was judged on whether it launched. The campaign was judged on clicks. The CRM was judged on whether it was set up. Nobody was judged on whether the whole thing grew the business.",
      },
      {
        type: "heading",
        text: "The costs nobody invoices you for",
      },
      {
        type: "paragraph",
        text: "Disconnected tools rarely show up as one big expense. They show up as small, steady leaks:",
      },
      {
        type: "key-points",
        items: [
          {
            title: "Lost leads.",
            body: "Enquiries sitting in an inbox, a spreadsheet or a WhatsApp chat that nobody owns.",
          },
          {
            title: "Manual work.",
            body: "Your team copying data from one tool to another every day.",
          },
          {
            title: "Mixed messages.",
            body: "A customer sees one message in an ad, another on the website and a third from your sales team.",
          },
          {
            title: "Slow decisions.",
            body: "When data lives in five places, nobody has the full picture.",
          },
          {
            title: "Coordination overhead.",
            body: "You end up managing the agencies, explaining the same thing five times.",
          },
        ],
      },
      {
        type: "heading",
        text: "What a connected system looks like",
      },
      {
        type: "paragraph",
        text: "The answer isn’t more services. It’s fewer gaps.",
      },
      {
        type: "paragraph",
        text: "Your website should connect with your marketing. Your marketing should connect with your CRM. Your CRM should connect with your operations. And your operations should support your customers.",
      },
      {
        type: "paragraph",
        text: "In practice, that can mean:",
      },
      {
        type: "unordered-list",
        items: [
          "Every form, call and WhatsApp message flows into one CRM automatically.",
          "New leads trigger follow-ups without anyone having to remember.",
          "Marketing reports show revenue, not just clicks.",
          "Your website, app and internal dashboards share the same data.",
          "Your brand looks and sounds the same wherever a customer meets it.",
        ],
      },
      {
        type: "paragraph",
        text: "When every part is connected, a business doesn’t just get easier to manage. It gets easier to grow.",
      },
      {
        type: "heading",
        text: "Questions to ask about your current setup",
      },
      {
        type: "unordered-list",
        items: [
          "If a lead comes in at 9 pm on a Saturday, what happens to it?",
          "Can you see in one place which channel brought in last month’s customers?",
          "How many hours a week does your team spend moving data between tools?",
          "When you want to change something on your website, how many people do you have to call?",
        ],
      },
      {
        type: "paragraph",
        text: "If those questions feel uncomfortable, you probably don’t need another agency. You need a system.",
      },
      {
        type: "heading",
        text: "Why Smrkonova was built this way",
      },
      {
        type: "paragraph",
        text: "Smrkonova exists because of this exact problem. We kept seeing ambitious businesses struggle. They weren’t short of effort. Everything around them was simply disconnected.",
      },
      {
        type: "paragraph",
        text: "So we brought strategy, design, development, automation and marketing under one roof, all working toward one goal: growth. The idea isn’t to offer more services. It’s to make sure the ones you have actually work together.",
      },
      {
        type: "paragraph",
        text: "Growth doesn’t come from services. It comes from systems.",
      },
    ],
  },
  {
    id: "restaurant-branding-rayara-tamara",
    slug: "restaurant-branding-rayara-tamara",
    title: "Branding Starts Long Before the Logo: Lessons from Building Rayara Tamara",
    primaryKeyword: "brand identity design",
    secondaryKeywords: [
      "restaurant branding",
      "branding agency Bangalore",
      "brand strategy",
    ],
    metaDescription:
      "A brand isn’t a logo. It’s every decision a customer feels. Here’s what we learned building Rayara Tamara, a restaurant rooted in Karnataka’s traditions, from idea to identity.",
    excerpt:
      "A brand isn’t a logo. It’s every decision a customer feels. Here’s what we learned building Rayara Tamara, a restaurant rooted in Karnataka’s traditions, from idea to identity.",
    category: "BRAND STRATEGY",
    categoryPill: "BRAND STRATEGY",
    subCategory: "BRAND IDENTITY DESIGN",
    badge: "BRAND STRATEGY • 5 MIN READ",
    readTime: "5 MIN READ",
    date: "DEC 2026",
    image: "/blogs/Blog 5 Branding before the logo@2x.png",
    author: {
      name: "Smrkonova Team",
      role: "Brand Identity & Creative Studio",
      avatar: "/images/small-logo.svg",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Some restaurants begin with a menu. Rayara Tamara began with a belief.",
      },
      {
        type: "paragraph",
        text: "Before a single brick was laid, before a meal was served, before the first guest walked in, there was only an idea. It was inspired by Karnataka, by Rayaru, by Tamra (copper), and by food that brings people together.",
      },
      {
        type: "paragraph",
        text: "Smrkonova was invited to turn that idea into a brand people would remember. Here’s what the project taught us about branding, and why the lessons apply well beyond restaurants.",
      },
      {
        type: "heading",
        text: "Lesson 1: Start with purpose, not visuals",
      },
      {
        type: "paragraph",
        text: "People assume restaurants begin with recipes. They don’t. They begin with purpose.",
      },
      {
        type: "paragraph",
        text: "The founders didn’t want another restaurant with a hundred-dish menu, or another modern café. They wanted a place where Karnataka’s traditions, culture, food and women’s empowerment could live under one roof.",
      },
      {
        type: "paragraph",
        text: "That purpose became our brief. It wasn’t design a logo. It was help people feel this.",
      },
      {
        type: "paragraph",
        text: "The lesson for any business: if you can’t explain why you exist, no amount of design will explain it for you.",
      },
      {
        type: "heading",
        text: "Lesson 2: Listen before you design",
      },
      {
        type: "paragraph",
        text: "Instead of opening Figma on day one, we listened.",
      },
      {
        type: "paragraph",
        text: "We visited the location and spent time with the founders. We explored why Rayaru mattered, why copper mattered, why lighting mattered, and why every guest should feel calm the moment they walked in.",
      },
      {
        type: "paragraph",
        text: "We only started designing once we understood the emotions behind the idea.",
      },
      {
        type: "paragraph",
        text: "A lot of branding problems come from skipping this step. A logo can look good and still say nothing true about the business.",
      },
      {
        type: "heading",
        text: "Lesson 3: Every design decision should mean something",
      },
      {
        type: "paragraph",
        text: "This wasn’t about picking colours. Each choice had a reason behind it:",
      },
      {
        type: "unordered-list",
        items: [
          "Earth for authenticity",
          "Copper for tradition",
          "Green for life",
          "Warm lighting for comfort",
          "Handmade textures for familiarity",
        ],
      },
      {
        type: "paragraph",
        text: "What came out wasn’t just a restaurant identity. It was an atmosphere.",
      },
      {
        type: "paragraph",
        text: "When every choice has meaning, the brand is easier to extend. New menus, new signage and new locations all have a clear logic to follow.",
      },
      {
        type: "heading",
        text: "Lesson 4: A brand is every touchpoint, not one",
      },
      {
        type: "paragraph",
        text: "Most branding projects stop at the logo. For Rayara Tamara, the logo was only the start.",
      },
      {
        type: "paragraph",
        text: "The work covered brand identity, the logo, naming direction, the colour system, typography, the interior visual language, wall art concepts, menu design, visiting cards, letterheads, marketing collateral, the website, the digital experience and future marketing strategy.",
      },
      {
        type: "paragraph",
        text: "Every touchpoint spoke the same visual language. That consistency is what makes a brand feel trustworthy, whether it belongs to a restaurant, a hospital or a manufacturer.",
      },
      {
        type: "heading",
        text: "Lesson 5: Design the experience, not just the look",
      },
      {
        type: "paragraph",
        text: "One of our favourite ideas had nothing to do with technology. It was about people.",
      },
      {
        type: "paragraph",
        text: "Every week, a special counter opens and guests taste a new dish. If people love it, it joins the permanent menu.",
      },
      {
        type: "paragraph",
        text: "The restaurant grows with its community, and customers become contributors.",
      },
      {
        type: "paragraph",
        text: "The experience goes beyond food, too. Women are the face of the restaurant, from the kitchen to service to hospitality. Even the uniforms were treated as part of the brand.",
      },
      {
        type: "paragraph",
        text: "Great brands aren’t only seen. They’re experienced.",
      },
      {
        type: "heading",
        text: "Lesson 6: Turn feelings into direction",
      },
      {
        type: "paragraph",
        text: "The founders knew exactly what they wanted people to feel. What they needed was a way to turn those feelings into a complete business identity.",
      },
      {
        type: "paragraph",
        text: "That gap is where many brands get stuck. We closed it through discovery workshops, mood boards, competitor research, several rounds of design exploration and a lot of shared conversation. Every finished brand rests on hundreds of small decisions.",
      },
      {
        type: "heading",
        text: "Lesson 7: Launch is the beginning",
      },
      {
        type: "paragraph",
        text: "Our role didn’t end at launch. We continue to support Rayara Tamara with the website, marketing, SEO, campaigns, social media and brand consistency, and with planning for future expansion and new locations.",
      },
      {
        type: "paragraph",
        text: "The goal was never just to launch a brand. It was to build one that can grow.",
      },
      {
        type: "heading",
        text: "What this means for your business",
      },
      {
        type: "paragraph",
        text: "You don’t need to be opening a restaurant for these lessons to apply. Whatever you’re building, ask:",
      },
      {
        type: "unordered-list",
        items: [
          "Can we explain why we exist in one sentence?",
          "Does every touchpoint tell the same story?",
          "Is our brand built to grow into new products, locations or markets?",
        ],
      },
      {
        type: "paragraph",
        text: "Before Rayara Tamara, there was only a vision. Today it has a name, a personality, a visual identity, a digital presence and a foundation designed to grow.",
      },
      {
        type: "paragraph",
        text: "That’s what Smrkonova builds. Not projects. Businesses ready for their next chapter.",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
