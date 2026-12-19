/* =====================================================================
   SITE SETTINGS  —  this is the ONLY file you need to edit.

   How to edit:
   • Only change the words BETWEEN the quote marks "like this".
   • Keep every quote mark, comma and bracket exactly where it is.
   • Click "Commit changes" when done. The site updates in about 1 minute.
   ===================================================================== */

window.SITE = {

  /* ---------- YOUR LINKS ---------- */
  applyLink:     "https://6cpbnsep.forms.app/volunteer-application-form",
  applyFormId:   "6813dff40d66edf2740dc77c",   // forms.app form number (shown on the page)
  communityLink: "https://www.skool.com/transformation-institute-4332/about?ref=3ef3dd6be05b41128e6156a1aac48ebd",
  instagramLink: "https://www.instagram.com/dzrae.gabrielle",
  email:         "dzrae@dzraegabrielle.com",


  /* ---------- SALE BANNER (top of the page) ----------
     showSale: true  = show the banner,  false = hide it.
     The banner also hides itself automatically after saleEnds.
     Date format: "YEAR-MONTH-DAY"                                    */
  showSale:  true,
  saleCode:  "SANTA",
  saleText:  "15% off your entire order",
  saleEnds:  "2026-12-31",


  /* ---------- PROGRAMS ----------
     Prices come from your Shopify store automatically.
     To change a price, change it in Shopify, not here.
     "shopifyId" is the product number from Shopify. Don't change it
     unless you replace the product.                                   */
  programs: [
    {
      name: "Fat Loss",
      goal: "lose fat",
      tagline: "Lose the fat. Keep your life.",
      description: "No extreme diets. No banned foods. Just a clear 12-week plan that fits real schedules.",
      includes: [
        "Beginner, intermediate and advanced plans",
        "Know exactly what to eat: targets, plate guide, sample days, grocery list",
        "Every exercise shown step by step",
        "Checklists and a tracker so you can see your progress"
      ],
      tag: "Signature program",
      shopifyId: "10994922193061"
    },
    {
      name: "Muscle Gain",
      goal: "build muscle",
      tagline: "Build lean, strong muscle without guessing.",
      description: "A 12-week plan that tells you what to lift, how heavy, and how to eat to grow.",
      includes: [
        "Beginner, intermediate and advanced plans",
        "Built-in progression so you keep getting stronger",
        "Eating guide with targets, sample days and a grocery list",
        "Every exercise shown step by step",
        "Checklists and a tracker to see your gains"
      ],
      tag: "",
      shopifyId: "10994985336997"
    },
    {
      name: "Build-A-Butt",
      goal: "grow my glutes",
      tagline: "Build the glutes you want, with a plan made for them.",
      description: "12 weeks of glute-focused training, mapped out week by week so every workout counts.",
      includes: [
        "Beginner, intermediate and advanced plans",
        "The best glute lifts, shown step by step",
        "Eating guide to support growth, with sample days and a grocery list",
        "Checklists and a tracker to see your progress"
      ],
      tag: "",
      shopifyId: "10995004113061"
    },
    {
      name: "General Health",
      goal: "feel healthier",
      tagline: "Feel stronger, move better, and stay consistent.",
      description: "A simple 12-week plan for energy, strength and habits that last. No gym obsession needed.",
      includes: [
        "Beginner, intermediate and advanced plans",
        "2–4 easy-to-fit workout days a week",
        "Simple eating guide, sample days and grocery list",
        "Every exercise shown step by step",
        "Daily checklists, plus sleep and recovery tips"
      ],
      tag: "",
      shopifyId: "10995022495909"
    }
  ],


  /* ---------- CLIENT RESULTS ----------
     This section stays hidden until you add at least one.
     To add one, copy this example, remove the two slashes (//) at the
     start of each line, and fill it in:

     { name: "Jessica M.", result: "Lost 22 lbs", quote: "What they said about working with you." },
  */
  testimonials: [
    // { name: "First name L.", result: "Lost 20 lbs", quote: "Their words here." },
  ],


  /* ---------- QUESTIONS & ANSWERS ---------- */
  faq: [
    {
      q: "Which program is right for me?",
      a: "Pick the goal that matters most to you right now: losing fat, building muscle, growing your glutes, or just feeling healthier. Still not sure? Tap “Message us” at the bottom of the page and we'll help you choose."
    },
    {
      q: "I'm a total beginner. Will this work for me?",
      a: "Yes. Every program comes with beginner, intermediate and advanced plans, and every exercise is shown step by step."
    },
    {
      q: "Do I have to cut out foods I love?",
      a: "No. There are no extreme diets and no banned foods. You get clear targets, a plate guide, sample days and a grocery list."
    },
    {
      q: "How long is each program?",
      a: "Each program is a 12-week plan, laid out week by week so you always know what to do next."
    },
    {
      q: "What's the difference between a program and 1:1 coaching?",
      a: "A program is a complete plan you follow on your own. 1:1 coaching is personal nutrition and training coaching built around you and your life. Coaching is sold separately and starts with a short application."
    },
    {
      q: "How do I use the discount code?",
      a: "Enter the code at checkout and the discount is applied to your whole order."
    }
  ]
};
