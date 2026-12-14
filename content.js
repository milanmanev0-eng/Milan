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
        title:"Afrodite.Levande — #PassTheRitual",
        category:"Paid social & brand campaign",
        status:"Independent campaign proposal",
        cover:["assets/afrodite-levande-cover.svg","Afrodite.Levande campaign artwork: Passed down. Made mine.","50% 50%"],
        intro:"A Greek skincare campaign proposal connecting inherited beauty rituals with a younger audience through creator-led storytelling, paid social and a measurable four-week activation plan.",
        skills:["Audience research","Campaign strategy","Creator marketing","Meta Ads","Budgeting & measurement"],
        sections:[
          {title:"01 · Campaign proposal",text:["Passed down. Made mine. Greek beauty rituals for a new generation. #PassTheRitual. My first paid social campaign proposal. The original deck includes the original brand sketch."]},
          {title:"02 · Brand and business goal",text:["The brand today: Mediterranean-inspired skincare, premium products and graceful aging, with the line “Age like a Greek goddess.” The business goal is to reach women aged 27–39 and increase sales without losing the existing 40–55 audience."]},
          {title:"03 · Competitor research",text:["KORRES: Greek heritage and younger audiences; keep the Greek identity. APIVITA: botanical science and creators; explain ingredients simply. Emmanouela: daily rituals and Spark Ads; use creator videos as ads. The INKEY List: skincare education and creative testing; test what people respond to."]},
          {title:"04 · Audience",text:["Current customers aged 40–55: retain the message of graceful aging and quality. New audience aged 27–39: ages 27–32 want simple routines that fit real life; ages 33–39 are addressed through quality and transparency."]},
          {title:"05 · Big idea",text:["#PassTheRitual: share a beauty ritual someone taught you, then make it your own. Show the ritual you learned; change it to make it yours; pass it on by tagging the campaign and nominating someone. Example: “My mum taught me to slow down. I made it my evening ritual.”"]},
          {title:"06 · Creative concepts",text:["Story Reel: “She taught me this.” Product demo: “A minute for yourself.” Ingredient carousel: show the product up close and explain a verified ingredient and how to use it. Opening lines to test: “She taught me this”; “The ritual I kept from my mum”; “One minute. No noise”; “What goes into my evening ritual?” CTAs: “Your turn. #PassTheRitual” and “Shop the ritual.”"]},
          {title:"07 · Social activation",text:["Start on TikTok and Reels, then promote the best videos on Meta. Seed: invite three creator pairs and agree fees and usage permissions. Participate: share an inherited ritual, add a personal twist, tag and nominate. Amplify: repost with permission and promote videos people watch and save. Optional TikTok filter: lavender frame and a question about the ritual; use a simple overlay if unavailable."]},
          {title:"08 · Four-week activation calendar",text:["Week 1 / Awareness: three creator videos and brand launch post. Week 2 / Engage: three short videos and Q&A; invite duets. Week 3 / Amplify: test the two best creator videos. Week 4 / Convert: product demo and approved offer."]},
          {title:"09 · Customer funnel",text:["Discovery: TikTok and Reels ritual relay; measure views and challenge posts. Consideration: Instagram carousel and product page; measure saves and site visits. Conversion: Meta Sales creator and demo ads; measure orders and cost per purchase. Retention: email with consent and a 30-day check-in; measure repeat purchase rate."]},
          {title:"10 · Meta Ads Manager setup",text:["Simulation, not a real Ads Manager screenshot. Campaign: AFL_DE_SALES_PassTheRitual_01. Prospecting audience: 27–39. Creative variants: ritual story, ingredient proof and product demo. Conversion location: website. Optimization event: purchase. Budget: €1,500 media cap over 28 days. Proposed audience: women aged 27–39 in Germany. Placements: automatic."]},
          {title:"11 · Media and costs",text:["Proposed €2,000 four-week budget: 75% / €1,500 Meta media; 15% / €300 creators; 10% / €200 editing and reserve. Start with Meta to keep the ad budget on one platform; test paid TikTok later if creator videos perform well. Confirm costs before launch."]},
          {title:"12 · Commercial model",text:["Illustrative assumptions: €60 per order, €30 contribution left before marketing costs, and 80% of orders from new buyers. Upside: €16.67 ad cost per order, 90 orders, 72 new buyers, €27.78 total cost per new buyer, +€700 after campaign costs. Base: €20.00, 75 orders, 60 new buyers, €33.33, +€250. Downside: €30.00, 50 orders, 40 new buyers, €50.00, −€500. Aim to spend less than €30 in total for each new customer before increasing budget."]},
          {title:"13 · Tracking and testing",text:["Check that the Meta Pixel records purchases correctly. Test a visit, add to cart and checkout. Check consent and order value. Test two openings: “She taught me this” versus the goddess message. Keep everything else the same and compare cost per purchase and click rate."]},
          {title:"14 · Optimization",text:["D1–3: check setup. D7: review ads. D14: check website. D21: refresh if needed. D28: increase or stop. Few clicks: test a stronger opening frame. Clicks but few sales: audit landing page, offer and checkout. Repeated ads and rising costs: try a new ad. New-buyer cost below €30: increase budget gradually if profitable."]},
          {title:"15 · Sources and next steps",text:["Sources: KORRES / Gen Z strategy; APIVITA / Origins; APIVITA / Creator awards; Emmanouela / TikTok case; INKEY List / TikTok case; TikTok / Effect guidelines; TikTok / Budget; Meta / Audience; Meta / Partnership ads; EU / Cosmetic claims. Confirm cosmetic claims, creator usage permissions, campaign setup and tracking, costs, landing page and checkout before launch. The proposal is independent and has not been launched."]}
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
