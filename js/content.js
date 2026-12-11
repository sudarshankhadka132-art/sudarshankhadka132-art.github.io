/* =============================================================================
   CONTENT.JS  —  the single source of truth for the whole site.

   The site is multi-page: each nav entry below is its own .html page, but ALL
   the words live here. To update the site, edit THIS FILE ONLY.

   Pages:  Su (home) · Cubicle Productivity (work) · Flirting with AI ·
           Meditation · Contact

   Anything marked  // ✎ EDIT ME  is a placeholder written for you to replace.
   ============================================================================= */

const CONTENT = {

  /* — Identity ------------------------------------------------------------- */
  name: "Sudarshan Khadka",   // shown as the bold wordmark on the left of the nav
  //tagline: "Product manager — fintech & AI. Based in Dubai.",

  // Home-page portrait. Drop a file at this path; until then a placeholder shows.
  portrait: "assets/images/portrait.jpg",
  portraitAlt: "Sudarshan Khadka",

  /* — Top navigation ------------------------------------------------------
     `page` must match the <body data-page="…"> of the matching .html file.  */
  nav: [
    { label: "Su",                    href: "index.html",      page: "su" },
    { label: "Cubicle Productivity",  href: "work.html",       page: "work" },
    { label: "Flirting with AI",      href: "ai.html",         page: "ai" },
    { label: "Meditation",            href: "meditation.html", page: "meditation" },
    { label: "Contact",               href: "contact.html",    page: "contact" },
  ],

  /* — Su  (home / about) --------------------------------------------------- */
  // Inline links use [label](url) — external URLs open in a new tab.
  intro: [
    "Turns out, my name is hard for most people to pronounce, especially outside South Asia. In my first week of college, a friend shortened it to Su — and it stuck. So, call me Su.",
    "I'm a Senior Product Manager at [Beehive Fintech](https://www.beehive.ae/), which is an [e& enterprise](https://www.eandenterprise.com/en/index.html) company. Before that I was a Product Manager at [Dapi](https://docs.dapi.com/docs/introduction-to-dapi), an open-banking startup backed by [Y Combinator](https://www.ycombinator.com/).",
    "I studied at New York University — a little pure maths and data science, some economic theory, and a lot of travelling. My home campus was Abu Dhabi, but I took classes in London and New York and ran field trips as far as Djibouti.",
    "All of it was paid for, in full, by a scholarship from the President of the UAE. I don't forget that. Without it, I wouldn't be where I am today.",
    "Outside work, I run and meditate — and sometimes both at the same time. I've been running regularly for five years now, and lately I've started entering long-distance events; I aim for at least one a year, a full marathon or a half. I also sit for an hour of meditation every day. You can read more about my experiences [here](meditation.html).",
    "Finally, here are a handful of [principles](philosuphy.html) I try to keep in mind and live by. I like to call them philoSuphy.",
  ],
  openToWork: false,
  status: "Open to new roles — ideally building at an AI company.",

  /* — Cubicle Productivity  (work) ---------------------------------------- */
  // Told as a story, not a résumé. Each entry is a chapter with prose paragraphs.
  // Paragraphs support [label](url) inline links.
  workIntro: "A short account of how I entered the labour force — and what it's offered me so far.",
  work: [
    {
      company: "Dapi",
      link: "https://docs.dapi.com/docs/introduction-to-dapi",
      image: "assets/images/dapi.jpg",
      //meta: "Product Analyst → Product Manager · March 2021 – June 2023",
      story: [
        "I joined Dapi as a Product Intern in the Spring of '21, the senior year of college. Dapi was (yes, “was” — the company no longer exists in its original form) an open-banking payments infrastructure provider, the first of its kind in the UAE. I knew nothing about payments — let alone Open Banking — but I was genuinely curious about what happens in the seconds after you tap a card. (Dapi actually built an alternative to card payments; but it was there that I picked up [The Anatomy of the Swipe](https://www.amazon.com/Anatomy-Swipe-Making-Money-Move/dp/1641374470) — the book that finally explained what happens after the tap.) Dapi was one of the first YC-backed startups to come out of the region, and one of the hottest at the time. It was the best place I could learn.",
        "I stayed on after graduation and spent two more years there. Looking back, wide-eyed college-grad Su probably romanticised working at a YC company a little too much — it was far, far from perfect, and often extremely messy. But the mess was the education. I learned how payments products actually get built, and how an early-stage startup does and doesn't work, first-hand.",
        "I came in as a Product Analyst and was soon promoted to Product Manager — though in practice I did a bit of everything. Some weeks I was the support guy, the marketing guy, customer success, and once or twice even HR. I learned a lot.",
      ],
    },
    {
      company: "Beehive Fintech",
      link: "https://www.beehive.ae/",
      image: "assets/images/beehive.JPG",
      //meta: "Product Manager → Senior Product Manager · July 2023 — Present",
      story: [
        "I joined Beehive in the summer of 2023 as a Product Manager. Beehive is an alternative SME lender, and it was on the cusp of being acquired by [e& enterprise](https://www.eandenterprise.com/en/index.html), one of the UAE's largest conglomerates — which made for an interesting time to arrive. When I joined, it was still fast and loose: a move-fast-and-break-things place with a startup culture at its heart. Over the years it has slowly become something closer to a corporate entity, and I've had a front-row seat to how that transition plays out, top to bottom — for better and for worse. Things are more robust now; they also move more slowly.",
        "The best opportunity Beehive gave me was scaling the system through automation. When I joined, we funded companies mostly through retail investors. Soon after, a large liquidity injection from Goldman Sachs sent our volumes up sharply. To keep up, we had to take the old processes apart, break them down to first principles, and rebuild them from scratch with automation at the core. It was genuinely cool to watch a process that once took a full day run in a tenth of the time.",
      ],
    },
  ],

  // Shown once at the bottom of the work page (applies to all chapters).
  workOutro: "For exact figures on what I achieved at Dapi and Beehive, please refer to [my résumé](SudarshanKhadka_Resume_Latest.pdf).",

  /* Parked for reference while writing the Beehive story (from the old résumé):
       - Launched an LLM-based AI sales agent for cold outreach — qualifying prospects in minutes instead of weeks.
       - Built a tool that reads clients' financial and bank statements and auto-generates the clarifying
         questions a credit analyst would ask — cutting assessment from a full day to minutes.
       - Conceptualised and launched a highly profitable lending product with one of the UAE's largest banks,
         lifting revenue potential by 25%+.
       - Own the reporting mechanisms and schedules for a lending product financed by Goldman Sachs.
     (C-BID and Revelio Labs removed per request.) */

  /* — Flirting with AI  (story + projects) --------------------------------
     Prose supports [label](url) inline links. */
  // A large pull-quote, floated on the right in place of an image (same as Meditation).
  aiQuote: {
    text: "It's just matrix multiplication, all the way down.",
    // author: "",   // optional — leave out for no attribution
  },
  aiIntro: [
    "My relationship with AI has been one of excitement, nausea, FOMO, despair, and hope — anything but normal. We go way back, actually; we just never got serious until recently.",
    "I was always around data — data-science courses and data-heavy internships early in college. Then one summer I read Yuval Noah Harari's [Sapiens](https://www.ynharari.com/book/sapiens/) and [Homo Deus](https://www.ynharari.com/book/homo-deus/), got so hooked on AI that I signed up for [Andrew Ng's Stanford machine-learning course](https://www.coursera.org/learn/machine-learning). Not my finest decision — I didn't have the mathematical maturity (or the coding chops) to get much out of it. Should have started with something more hands-on.",
    "At Dapi we weren't doing much AI, but that's where I was when GPT-3 and ChatGPT landed. I became the office's first adopter, showing my engineering colleagues what it could do. They mostly scoffed.",
    "Even then I wasn't doing anything serious — mostly making it write jokes or hallucinate. That changed in the spring of 2025, when I was asked to prototype a voice agent for outbound calls at Beehive. I got genuinely curious about LLMs; I simply couldn't understand how they did what they did. That sent me to Sebastian Raschka's [Build a Large Language Model (From Scratch)](https://www.manning.com/books/build-a-large-language-model-from-scratch). I read it two or three times — still fuzzy on plenty — but I got the big idea: it's all just next-token prediction. Which made it more mind-blowing, not less. How can a model trained only to guess the next word be this good at so many things?",
    "That pulled me into flirting with AI after hours and on weekends (it helped that the attitude toward AI at work was net-negative). I wasn't sure what to build. X and LinkedIn were all noise — everyone shipping products, going viral, getting rich overnight. Then a thought clicked: AI is collapsing the cost, in money and time, of building products — so far more people will build them, the market will get crowded, and everyone will be fighting for attention. Whoever owns an audience, and therefore their attention, wins. So I started an AI newsletter, [The LLM Signals](https://thellmsignals.substack.com/), on the real, non-fluffy impact of AI in business, and started posting on LinkedIn. The newsletter didn't take off; a few LinkedIn posts did — big.",
    "After four or five months, I started doubting myself. I was writing about AI but not actually using the new tools as much as I wanted to — there are only so many hours in a day. So I paused the newsletter (kept LinkedIn) and turned to building real things instead.",
    "Right now I'm in the middle of two projects. I haven't really thought what I want to do with them. I am just trying to have fun and learn.",
  ],
  projectsHeading: "What I'm building",
  projects: [
    {
      name: "Cell Labs",
      logo: "assets/images/cell-labs-logo.png",
      meta: "building",
      description: "A clinical decisioning tool for oncologists. Given a patient's case, it surfaces treatment options grounded in recent medical literature and the guidelines of cancer bodies like ESMO and NCCN.",
      href: "https://mdt-agent-web.onrender.com/",
      linkLabel: "Check it out",
    },
    {
      name: "Active Reader",
      logo: "assets/images/active-reader-logo.png",
      meta: "building",
      description: "A tool I built for myself. I love essays but rarely have time to sit and read them; this reads them to me on the walk home. But it isn't an audiobook — it's an AI reader with personality that you can interrupt to ask questions or have it explain an idea you're stuck on.",
      href: "https://active-reader.onrender.com/auth",
      linkLabel: "Check it out",
    },
  ],

  /* — Meditation ----------------------------------------------------------
     Prose supports [label](url) inline links. */
  // A large pull-quote, floated on the right in place of an image.
  meditationQuote: {
    text: "Attention is the rarest and purest form of generosity.",
    author: "Simone Weil",
  },
  meditationIntro: [
    "I've practised meditation consistently for over four years. On weekdays I sit for an hour in the morning — usually 7:30 to 8:30 AM; on weekends, in the afternoon, after coffee. Keeping the routine is the hard part, but I logged 234 hours in 2023, close to 200 in 2024, 160 in 2025 — and I'm going strong this year.",
    "Four years in, I've had the full range of experiences. Early on, I spent whole hours half-asleep. Other times I was completely lost in thought — work, relationships, family. Once or twice I've had to pause mid-session for the bathroom (though I kept meditating on the toilet — maybe that counts).",
    "But credit where it's due: there have been genuinely insightful sessions too. Sessions where the line between self and world dissolved and there was only this — pure experience, unadulterated by thought or the constructed self. Practising a technique called the Jhanas, I've reached levels of concentration that let me be fully present with sensation in the body — delicious, grounding, quiet. In some sittings, my hands, resting on my thighs, seemed to expand until they covered them entirely.",
    "Learning to meditate has been the best investment of my personal time. I don't think it's an overstatement to say the world would be better if more people spent a few minutes learning how. Unrecognised thoughts are at the root of almost all mental suffering, and meditation teaches you to notice a thought without having to act on it. Thoughts aren't the enemy — everything humanity has built began as a thought in someone's head; cogito, ergo sum. The trouble starts when thoughts go unnoticed, and when we start mistaking every passing one for our self.",
    "That problem is why I started [The Beautiful Minds Lab](https://beautifulmindslab.substack.com) — a Substack about noticing, one thought at a time. I've written a number of essays on the idea; you can read them [here](https://beautifulmindslab.substack.com). A few selected pieces are below.",
  ],

  // Selected Substack posts, shown as cards.
  meditationPosts: [
    {
      title: "A Taste of Enlightenment",
      subtitle: "Brain push-ups.",
      date: "Jan 2025",
      href: "https://beautifulmindslab.substack.com/p/on-meditation",
      image: "https://substack-post-media.s3.amazonaws.com/public/images/5331adfe-9a42-4448-b312-7030e5f2da4c_1726x1508.png",
    },
    {
      title: "Meditation is too important to be pay-walled",
      subtitle: "Start meditating today — great resources, for a grand total of $0.",
      date: "Mar 2025",
      href: "https://beautifulmindslab.substack.com/p/meditation-is-too-important-to-be",
      // ✎ Substack has no custom cover for this post — using the publication logo
      //   (same as On Repetition). Drop a file in assets/images and swap this to
      //   differentiate, e.g. image: "assets/images/med-paywalled.jpg".
      image: "https://substack-post-media.s3.amazonaws.com/public/images/4afd4d39-2226-4d44-89eb-bef679e2a3db_1024x1024.png",
    },
    {
      title: "Letting Ego Go",
      subtitle: "The one you think is you is just another thought.",
      date: "Feb 2025",
      href: "https://beautifulmindslab.substack.com/p/letting-ego-go",
      image: "https://substack-post-media.s3.amazonaws.com/public/images/01cfbd54-0217-4826-94ea-c546288f02dc_1024x608.png",
    },
    {
      title: "On Repetition",
      subtitle: "Simple yet difficult.",
      date: "Mar 2025",
      href: "https://beautifulmindslab.substack.com/p/on-repetition",
      image: "https://substack-post-media.s3.amazonaws.com/public/images/4afd4d39-2226-4d44-89eb-bef679e2a3db_1024x1024.png",
    },
  ],

  // Substack subscribe box (iframe). Set to "" to hide it.
  substackEmbedUrl: "https://beautifulmindslab.substack.com/embed",
  substackNote: "If this topic interests you too, subscribe below. I haven't been very active with it lately — my focus is elsewhere for now — but I fully intend to get back to it before long.",

  /* — Writing  (essays) ---------------------------------------------------
     ✎ Swap in your real Substack posts.                                    */
  writingIntro: "I write to figure out what I think — mostly on behavioural economics, product, and the mind.",
  writing: [
    { date: "2025", title: "An essay title goes here", href: "https://beautifulmindslab.substack.com" },     // ✎ EDIT ME
    { date: "2025", title: "Another piece you're proud of", href: "https://beautifulmindslab.substack.com" }, // ✎ EDIT ME
  ],
  writingCta: { label: "The Beautiful Minds Lab — my Substack ↗", href: "https://beautifulmindslab.substack.com" },

  /* — Contact -------------------------------------------------------------- */
  contactIntro: "The best way to reach me is email.",
  links: [
    { label: "Email",    icon: "email",    value: "sk6852@nyu.edu",          href: "mailto:sk6852@nyu.edu" },
    { label: "LinkedIn", icon: "linkedin", value: "sudarshan-khadka",        href: "https://www.linkedin.com/in/sudarshan-khadka-781a65123/" },
    { label: "X",        icon: "x",        value: "@apieceofsushie",         href: "https://x.com/apieceofsushie" },
    { label: "Substack", icon: "substack", value: "The Beautiful Minds Lab", href: "https://beautifulmindslab.substack.com" },
  ],
  resume: { label: "Résumé (PDF)", href: "SudarshanKhadka_Resume_Latest.pdf" },

  /* — philoSuphy  (hidden page — not in nav; reached from the home "principles" link) --
     Each item can be { title, body } OR a plain "string". Prose supports [label](url). */
  philoSuphy: {
    intro: [
      "Every now and then — usually when I'm running or meditating — I get a sudden pang of insight. Most are probably just derivatives of something I've read, or heard on a podcast. But every so often one feels genuinely interesting.",
      "The hard part is catching them. I can rarely note one down in the moment, and often it's gone by the time I can. Still, here are the ones I've managed to write down — with one caveat: not all are strictly original. A few are just my own spin on something I came across elsewhere.",
    ],
    principles: [
      "A thought is to the human brain what friction is to physics — a necessary evil.",
      "Reading is good and all, but it can also be a form of procrastination — especially for smart people. Read too much and you start drowning out your own original thoughts and ideas.",
      "Nobody cares about you in the way that keeps most people afraid to show up. People are innately, hugely self-ish — each of us is the lead actor in our own world, and you'd be lucky to occupy even a little real estate in anyone else's. So don't worry about being judged. Get out and show up.",
      "Social media — and especially short-form content — will, I think, be remembered as the single biggest event in the downfall of humankind.",
      "Free will is an illusion; of that I'm totally convinced. I'm just not sure how that fact is any use to me in living a mortal life.",
      "Being fully, 100% present with the present moment is the greatest gift you can give yourself.",
      "Sweating is the biggest mental-health hack there is.",
      "Leslie Lamport said it best: if you think without writing, you only think you're thinking.",
      "Messi is the best footballer in the world, and I doubt the taste of anyone who says otherwise.",
      "When someone says “just kidding” after saying something, they usually aren't — they mean it.",
      "Pay attention to what makes you angry or triggered — then move toward it or away from it, as the situation demands.",
    ],
    // A closing note under the list.
    outro: "This list isn't exhaustive, of course — it's a forever-work-in-progress, a living thing I'll keep adding to as I gather more insights.",
  },

  footer: "",   // empty → the footer bar is hidden entirely

  /* — Parked (not shown on any page yet) ----------------------------------
     Book recommendations from the earlier version, kept so they're not lost.
     Say the word and I'll give Reading its own page or fold it into Writing. */
  reading: [
    { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", note: "Pointed me toward behavioral economics." },
    { title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson", note: "Leverage, judgement, living deliberately." },
  ],
};
