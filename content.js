// Milan's portfolio. Keep text in quotes. A blank address hides that link.
// Photo entries are ["file path", "description for screen readers", "crop position"].
const portfolio = {
  name: "Milan Manev",
  year: "2026",
  location: "North Macedonia",
  email: "milanmanev9@gmail.com",
  linkedin: "https://www.linkedin.com/in/milan-manev-016568287/",
  tiktok: "https://www.tiktok.com/@milanmanev12",
  cv: "Milan-Manev-CV.pdf",
  pdf: "Milan-Manev-Portfolio.pdf",
  // Set to your published site URL (ending with /) after approval.
  publicURL: "https://milanmanev0-eng.github.io/Milan/",
  order: ["home","about","approach","experience","skills","projects","beyond","faq","contact"],
  navigation: {
    home:"Home", about:"About", approach:"My Approach", experience:"Experience",
    skills:"Skills & Education", projects:"Projects", beyond:"Beyond Work", faq:"FAQ", contact:"Contact"
  },
  labels: {
    explore:"Explore my work", approach:"My approach", about:"Get to know me", scroll:"Scroll to explore",
    cv:"Download CV", pdf:"Download portfolio", email:"Email", linkedin:"LinkedIn", top:"Back to top",
    read:"Read case study", all:"All projects", projectPDF:"Download case study", next:"Next project",
    menu:"Menu", close:"Close", education:"Education & certifications"
  },
  hero: {
    title:["MILAN","MANEV."],
    kicker:"Junior paid social and growth marketer",
    headline:["Curious about people.", "Fascinated by what makes them act."],
    intro:"I’m Milan, a junior paid social and growth marketer with a background in sales and a growing interest in where creativity, psychology and data meet.",
    photos:[
      ["assets/milan-cv.jpeg","Milan smiling in a white shirt","50% 0%"],
      ["assets/11.jpg","Glass towers framing a patch of sky","50% 50%"],
      ["assets/15.jpg","An open road through a rocky canyon","50% 58%"]
    ]
  },
  about: {
    title:["A little more","than my CV."],
    photo:["assets/14.jpg","Light catching the angled facade of a museum","56% 50%"],
    opening:"Why do I scroll past one ad and send the next one to a friend?",
    paragraphs:[
      "I like catching myself in those moments. Was it the first line? The timing? Or did I already have someone in mind when I saw it?",
      "In sales, I learned to listen for the moment a conversation changed. A question about price could turn into a conversation about trust, timing or what had gone wrong before.",
      "That’s what drew me to marketing. I get to look for patterns in how people respond, try a different idea and see what changes.",
      "I’m early in that journey. I’m building my own projects and learning how paid social and analytics can help me make better creative decisions."
    ],
    quote:"I tend to notice things, question them, and wonder how they could work better."
  },
  approach: {
    title:["How I","think."],
    experiment:{
      title:"One dessert. Two invitations.",
      prompt:"For The Culinary Passport, I’d try two openings for the same Reel. Which would you send to a friend?",
      options:[
        ["A · Curiosity","Where can a spoon take you this Wednesday?","I’d let the first bite hint at the country and save the reveal for the end."],
        ["B · Connection","You’ve said “we should catch up” three times. How about dessert on Wednesday?","I’d use a line that reminds you of someone you’ve been meaning to see."]
      ],
      measure:"I’d keep the footage, audience and budget the same, then compare shares per 1,000 views and cost per reservation."
    },
    rows:[
      ["I observe.","I pay attention to the pause after a question, the word someone repeats or the point where a viewer stops watching."],
      ["I question.","If a message gets more clicks, I want to know who clicked and what they expected to find."],
      ["I experiment.","I like taking one idea and writing two openings. What changes if I start with the customer’s problem instead of the product?"],
      ["I adapt.","At a busy reception desk, some people wanted options. Others just needed a quick answer. I learned to adjust my pace."],
      ["I connect.","In sales, listening first helped me explain value in the words the other person was already using."]
    ]
  },
  experience: {
    title:["Where I’ve been.","What I’ve learned."],
    roles:[
      {role:"Sales Development Representative", company:"", dates:"",
       text:"I learned to spot potential customers, start B2B conversations and ask what mattered to the person on the other end. An objection gave me a reason to slow down, listen and understand what was getting in the way of a decision."},
      {role:"Receptionist", company:"", dates:"",
       text:"Working with international guests taught me to read a situation quickly, solve practical problems and set clear expectations."}
    ]
  },
  skills: {
    title:["What I know.","What I’m building."],
    groups:[
      ["Sales & communication","In practice","B2B prospecting, active listening, handling objections, building relationships and explaining value."],
      ["Marketing","Foundations","Consumer behaviour, customer journeys, marketing funnels, audience segmentation and content strategy."],
      ["Analytics","Independent practice","Reading YouTube Analytics, comparing traffic sources and interpreting click-through rate, engagement and audience retention."],
      ["Paid social & growth","Learning","Planning campaigns, choosing KPIs, testing creative ideas and understanding acquisition and retention."],
      ["Technology & AI","Exploring","How AI can help me draft variations of a message and how to check those ideas against real audience feedback."]
    ],
    toolsTitle:"Tools I’m familiar with",
    tools:[
      ["Python","python.svg"],["LLM models",""],["GitHub","github.svg"],
      ["HubSpot CRM","hubspot.svg"],["Microsoft tools",""],["Google Analytics 4","googleanalytics.svg"],
      ["Meta Ads Manager","meta.svg"],["CapCut",""]
    ],
    // Add only confirmed records. Use "In progress" for unfinished courses.
    education: [
      {name:"Social Media Marketing Certification", provider:"HubSpot Academy", status:"Completed · 2026"}
    ]
  },
  projects: {
    title:["Ideas in","practice."],
    empty:"I’m putting my first project stories together. In the meantime, here’s how I think through a problem.",
    note:"Selected work coming soon",
    intro:"Personal projects, independent studies and marketing experiments. Each starts with a question I couldn’t quite leave alone.",
    items:[
      {
        slug:"audience-analysis",
        published:false,
        page:"audience-analysis.html",
        title:"Who stays after the click?",
        category:"YouTube content & audience analysis",
        status:"Independent analysis",
        cover:["assets/audience-cover.jpg","Cover of the audience analysis, with a film strip in the shape of a play button","50% 50%"],
        intro:"I revisited my first YouTube video to explore how viewers found it, what earned a click and where attention faded.",
        skills:["Audience analysis","YouTube Analytics","Creative testing"]
      },
      {
        slug:"river-journal",
        published:true,
        title:"How a conversation led to a cruise booking",
        category:"Sales & relationship building",
        status:"Personal experience",
        cover:["assets/river-journal-cover.jpg","Illustration of a river cruise ship passing a riverside town","50% 50%"],
        intro:"A personal story about listening, recognizing an opportunity and introducing travellers to a licensed adviser.",
        skills:["Relationship building","Commercial awareness","Communication"],
        pdf:"assets/river-journal.pdf",
        sections:[
          {title:"The story",text:["During my time at Scylla, I got to know guests over the course of a river cruise. A conversation about my ambition to become a travel adviser led, a month later, to an introduction."]},
          {title:"The opportunity",text:["Two travellers were interested in booking a European cruise. I knew I did not have the experience or authorization to arrange it independently, so I introduced them to Rosa, a licensed travel adviser."]},
          {title:"The outcome",text:["Rosa handled the booking. We split the 18% commission equally, and my 9% share came to $800. The experience showed me how trust built over time can shape a decision when the right moment arrives."]},
          {title:"Read the journal",text:["The original two-page journal shares the full story and what the experience meant to me."]}
        ]
      },
      {
        slug:"culinary-passport",
        published:true,
        page:"culinary-passport.html",
        title:"The Culinary Passport",
        category:"Local marketing & customer engagement",
        status:"Independent proposal",
        cover:["assets/culinary-passport-cover.jpg","The Culinary Passport concept, a passport beside a dessert","50% 50%"],
        intro:"A Wednesday dessert concept designed to bring people together, encourage return visits and explore the economics of a local restaurant pilot.",
        skills:["Campaign planning","Customer engagement","Measurement"]
      },
      {
        slug:"afrodite-levande",
        published:true,
        page:"afrodite-levande.html",
        pdf:"assets/afrodite-levande.pdf",
        title:"Afrodite.Levande — #PassTheRitual",
        category:"Paid social & brand campaign",
        status:"Independent campaign proposal",
        cover:["assets/afrodite-levande-cover.svg","Afrodite.Levande campaign artwork: Passed down. Made mine.","50% 50%"],
        intro:"A Greek skincare campaign proposal connecting inherited beauty rituals with a younger audience through creator-led storytelling, paid social and a measurable four-week activation plan.",
        skills:["Audience research","Campaign strategy","Creator marketing","Meta Ads","Budgeting & measurement"],
        sections:[
          {title:"01 · Campaign proposal",text:["Passed Down. Made Mine. Greek beauty rituals for a new generation. #PassTheRitual is a four-week paid social proposal for the fictional brand Afrodite.Levande."]},
          {title:"02 · The 30-second summary",text:["Reach women 27–39 without losing the 40–55 core. Share a beauty ritual someone taught you, then make it your own. Creators seed it, Meta ads scale it. €2,000 over four weeks; scale below €25 total cost per order; hold and optimise at €25–30; stop above €30."]},
          {title:"03 · Brand and business goal",text:["Mediterranean-inspired premium skincare, graceful aging and the line “Age like a Greek goddess.” Reach women aged 27–39 and grow sales without losing the 40–55 core. Focus on simple routines for 27–32 and quality and transparency for 33–39. Keep the existing tagline on site, email and packaging for the core audience."]},
          {title:"04 · Research",text:["KORRES: keep the Greek identity. APIVITA: explain ingredients simply. Emmanouela: use creator videos as ads. The INKEY List: test what people respond to. Connect younger and older women through shared rituals."]},
          {title:"05 · Big idea",text:["Show the ritual you learned, change it to make it yours, then pass it on with #PassTheRitual and nominate someone. Three micro-creator pairs feature a younger creator and the older woman who taught her."]},
          {title:"06 · Creative",text:["Story Reel: “She taught me this.” Ingredient carousel: “What's in my ritual?” Product demo: “A minute for yourself.” Test two openings with everything else identical: “She taught me this.” and “The ritual I kept from my mum.” Use a 50/50 split, equal spend and the same audience for at least seven days and 1,000 clicks per opening, then compare cost per purchase and click rate. Confirm ingredient claims with the brand."]},
          {title:"07 · Four-week plan",text:["Week 1: three creator videos and brand launch post. Week 2: three short videos, Q&A and duets. Week 3: promote the two best creator videos on Meta. Week 4: product demo and approved offer. Discovery on TikTok and Reels, consideration on Instagram, conversion through Meta sales ads, retention through email with consent."]},
          {title:"08 · Budget",text:["€2,000 total: €1,500 Meta ads, €300 creators, €200 editing and reserve. Illustrative assumptions: €60 per order, €30 contribution before marketing costs, 80% new buyers. Upside: 90 orders, €22.22 total cost per order, €27.78 per new buyer, +€700. Base: 75 orders, €26.67 per order, €33.33 per new buyer, +€250. Downside: 50 orders, €40 per order, €50 per new buyer, −€500."]},
          {title:"09 · Measurement",text:["Proposed targets: 25+ UGC posts from unpaid creators, 60+ nominations, 30%+ three-second view rate on promoted creator videos and 50%+ order share from women aged 40–55. Review at days 14 and 28 alongside cost per order."]},
          {title:"10 · Execution",text:["Check purchase tracking, consent and order value. Day 1–3 setup, day 7 ads, day 14 website, day 21 refresh, day 28 scale or stop. If few click, test a stronger opening; if clicks but few sales, audit landing page, offer and checkout; if costs rise as ads repeat, try a new ad. Increase budget gradually only if cost per order is under €25. No campaign has been run. Sources are listed in the full PDF."]}
        ]
      },
      // Paste additional projects from templates/project.js here.
    ]
  },
  beyond: {
    title:["Life outside","the brief."],
    items:[
      {topic:"Running", heading:"My reset button.", photo:["assets/7.jpg","A winding path across a hillside","42% 50%"],
       text:"When my head gets crowded, a long run clears it. I like the quiet and the feeling of getting a little better, one run at a time."},
      {topic:"Learning", heading:"Curiosity rarely takes a day off.", photo:["assets/42.jpg","Sunlight across desks in a quiet workspace","54% 50%"],
       text:"I’m learning German (still challenging!) and exploring new technology. I like having something unfamiliar to figure out."},
      {topic:"New experiences", heading:"Comfortable outside my comfort zone.", photo:["assets/26.jpg","A coastal town seen from the water","50% 55%"],
       text:"I enjoy finding my way around a new place, meeting different people and hearing how they see the world."}
    ]
  },
  faq: {
    title:["Got questions","for Milan?"],
    rows:[
      ["What should future colleagues know about you?","I’m calm, spontaneous and open-minded. I enjoy challenging myself and connecting with the people around me. I tend to listen first, observe and ask a lot of questions. And I’ll rarely say no to a Friday night beer!"],
      ["What do you do outside of work?","Running is my reset button. When my head gets crowded, a long run clears it. I’m also learning German (still challenging!), exploring new ideas and building marketing projects simply because I enjoy it."],
      ["Why did you move from hospitality to marketing?","Hospitality taught me to read people, understand their needs and adapt quickly. Marketing lets me take that curiosity further. I can explore the psychology behind a decision, try a creative idea and look for patterns in the response."],
      ["Are you open to a long-term commitment?","Definitely. I’d love to grow within a team, build meaningful relationships, take on more responsibility and eventually become someone others can learn from."]
    ]
  },
  contact: {
    title:["Let’s start a","conversation."],
    paragraphs:[
      "I’m looking for an opportunity to learn, contribute and grow alongside people who are passionate about marketing.",
      "I’m looking for a junior paid social and growth marketing opportunity at a creative or digital agency. If you think I could be a good addition to your team, I’d love to hear from you."
    ]
  }
};
