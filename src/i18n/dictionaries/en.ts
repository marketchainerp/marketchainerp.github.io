/**
 * English copy for the landing page. This file defines the shape every other
 * locale must match (see Dictionary in ./index.ts).
 *
 * Conventions:
 * - {name} placeholders are filled with fmt().
 * - **text** marks emphasis, rendered by <Rich />.
 * - Sample numbers stay in the components; only words live here.
 */
const en = {
  meta: {
    homeTitle: "MarketChain POS & ERP for Small Business | Free Offline POS",
    homeDescription:
      "Free POS and ERP software for shops, cafés and restaurants. Manage sales, inventory, purchasing and reports. Works offline on your own computer, or in the cloud.",
  },

  common: {
    homeAria: "MarketChain home",
  },

  language: {
    label: "Language",
    switchTo: "Switch to {language}",
  },

  theme: {
    label: "Theme",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
  },

  nav: {
    links: {
      product: "Product",
      intelligence: "Intelligence",
      reports: "Reports",
      features: "Features",
      pricing: "Pricing",
      posPackages: "POS Packages",
      docs: "Guides",
    },
    backToSite: "Back to site",
    signIn: "Sign in",
    startFree: "Start free",
    toggleMenu: "Toggle menu",
  },

  downloadButton: {
    title: "Free for your computer",
    allPlatforms: "Windows · macOS · Linux",
    forPlatform: "For {name} · {fileType}",
    comingSoon: "{name} {fileType} · coming soon",
    mobile: "Desktop app · open on your computer",
    ariaLabel: "Download MarketChain for {name} ({description}, {fileType})",
  },

  hero: {
    eyebrow: "ERP & Business Intelligence for Growing Businesses",
    title: "Run your business with clarity.",
    subtitle:
      "MarketChain ERP turns your sales, purchasing, inventory, and financial data into insights that help you make better business decisions.",
    seeHow: "See how it works",
    cloudTrial: "Prefer the cloud? Start a free trial",
    phoneApp: "Use it on your phone",
    modules: ["Sales", "Purchasing", "Inventory", "Financial intelligence"],
  },

  dashboard: {
    windowTitle: "Business Dashboard · This month",
    healthTitle: "How is your business doing?",
    needsAttention: "Needs attention",
    health: {
      grossMargin: "Gross margin",
      costsCovered: "Costs covered",
      salesGoal: "Sales goal",
    },
    kpis: {
      sales: "Sales",
      grossProfit: "Gross profit",
      runningCosts: "Running costs",
      netProfit: "Net profit",
    },
    noChange: "No change",
    vsLastMonth: "vs last month",
    chartTitle: "Sales compared with goal",
    goalMet: "Goal met",
    toGoal: "{amount} to goal",
    chartAria:
      "Sample monthly sales from May to December, rising from $22,100 to $28,000, compared with a goal that rises to $30,000",
    salesMade: "Sales made",
    monthlyGoal: "Monthly goal",
    salesPoint: "{month} sales: {amount}",
    goalPoint: "{month} goal: {amount}",
    months: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    attentionTitle: "What needs your attention?",
    priority: { HIGH: "HIGH", MEDIUM: "MEDIUM" },
    attention: {
      noodles: "Instant Noodles will run out in about 5 days",
      milk: "Fresh Milk 1L costs 11% more from your supplier",
      oil: "Cooking Oil 1L has 94 days of stock (target 60)",
    },
    inventoryTitle: "Inventory",
    columns: { product: "Product", inStock: "In stock", lasts: "Stock lasts", status: "Status" },
    status: {
      lowStock: "Low stock",
      overstock: "Overstock",
      slowMoving: "Slow moving",
      healthy: "Healthy",
    },
    inventory: {
      noodles: { product: "Instant Noodles", stock: "120 packs", lasts: "5 days" },
      water: { product: "Bottled Water 1.5L", stock: "540 bottles", lasts: "18 days" },
      oil: { product: "Cooking Oil 1L", stock: "410 bottles", lasts: "94 days" },
      shampoo: { product: "Shampoo 400ml", stock: "38 bottles", lasts: "No sales in 72 days" },
    },
  },

  problem: {
    title: "Most businesses have the data. The problem is knowing what it means.",
    subtitle:
      "Sales records, purchase orders, inventory, supplier information, expenses, financial transactions — it's usually all there. The owner still ends up asking questions that no single report answers.",
    columns: { asks: "The owner asks", combines: "MarketChain combines", answers: "And answers" },
    combinesSr: "MarketChain combines",
    sources: { Purchases: "Purchases", Sales: "Sales", Inventory: "Inventory", Suppliers: "Suppliers" },
    types: { Trend: "Trend", Insight: "Insight", Risk: "Risk", Recommendation: "Recommendation" },
    rows: {
      buying: {
        question: "Are we buying too much?",
        answer: "This month you spent $30,000 on stock but sold $28,000.",
      },
      moving: {
        question: "Which products are actually moving?",
        answer: "Fresh Milk sells about 30 a day. Shampoo 400ml has sat on the shelf for 72 days.",
      },
      tiedUp: {
        question: "Where is our money tied up?",
        answer: "Cooking Oil has 94 days of stock against a 60-day target.",
      },
      reorder: {
        question: "What should we order next?",
        answer: "Order 230 packs of Instant Noodles today. They run out in 5 days and delivery takes 7.",
      },
    },
    footnote: "Every record is analyzed together, not stored in isolation.",
  },

  features: {
    title: "Everything your business needs. Connected.",
    items: {
      sales: {
        title: "Sales management",
        description: "Track transactions, customers, revenue, discounts, taxes, and sales performance.",
      },
      purchasing: {
        title: "Purchasing",
        description: "Manage purchase orders, suppliers, costs, receiving, and purchasing activity.",
      },
      inventory: {
        title: "Inventory",
        description: "Understand stock levels, stock age, inventory movement, and slow-moving products.",
      },
      suppliers: {
        title: "Supplier management",
        description: "Track supplier relationships, purchasing costs, lead times, MOQs, and preferred suppliers.",
      },
      financial: {
        title: "Financial reports",
        description: "Understand revenue, costs, gross profit, cash position, and business sustainability.",
      },
      intelligence: {
        title: "Business intelligence",
        description: "Turn operational data into insights, risks, and actionable business information.",
      },
    },
  },

  differentiator: {
    title: "Your ERP should tell you more than what happened.",
    subtitle:
      "Most systems give you reports and leave the thinking to you. MarketChain reads the same data and tells you what it means.",
    traditional: {
      label: "Traditional ERP",
      title: "Shows what happened",
      reportTitle: "Stock report · This week",
      columns: { item: "Item", inStock: "In stock", sold: "Sold" },
      items: {
        noodles: "Instant Noodles",
        oil: "Cooking Oil 1L",
        milk: "Fresh Milk 1L",
        shampoo: "Shampoo 400ml",
      },
      footnote: "The numbers are all there. Working out what they mean, and what to do about it, is up to you.",
    },
    marketchain: {
      label: "MarketChain",
      title: "Tells you what it means",
      answers: [
        {
          question: "What is changing?",
          answer: "Sales are up 5.7%, but you keep less from each sale (23.5% → 22.0%).",
        },
        { question: "What is at risk?", answer: "Instant Noodles will run out in about 5 days. Delivery takes 7." },
        { question: "Where is money tied up?", answer: "Cooking Oil has 94 days of stock against a 60-day target." },
        { question: "What should you check?", answer: "Fresh Milk now costs 11% more from your supplier." },
        { question: "What could you do next?", answer: "Order 230 packs of noodles and hold off on more oil." },
      ],
    },
    footnote: "Decision support, not decision replacement. You stay in charge.",
  },

  intelligence: {
    title: "Turn business data into signals.",
    subtitle: "MarketChain watches your sales, stock and purchases, then tells you in plain language what needs your attention.",
    priority: { HIGH: "HIGH", MEDIUM: "MEDIUM", LOW: "LOW" },
    reorder: {
      label: "Reorder",
      title: "Instant Noodles will run out in about 5 days",
      insight: "Delivery takes 7 days, so ordering today avoids 2 days of empty shelves.",
      rows: { inStock: "In stock", perDay: "Selling per day", delivery: "Supplier delivery time" },
      values: { inStock: "120 packs", perDay: "25 packs", delivery: "7 days" },
      suggested: "Suggested order (covers the next 14 days)",
      suggestedValue: "230 packs",
    },
    price: {
      label: "Purchase price",
      title: "Fresh Milk 1L costs 11% more",
      insight: "Your latest supplier invoice is higher than last time. Check your selling price to protect your margin.",
      before: "Before",
      now: "Now",
      change: "+$0.20 per bottle (+11.1%)",
    },
    purchaseVsSales: {
      label: "This month",
      title: "You bought more stock than you sold",
      insight: "You spent $2,000 more on stock than you earned from sales. Hold back on new orders until sales catch up.",
      spent: "Spent on stock",
      sales: "Sales",
    },
    overstock: {
      label: "Overstock",
      title: "Cooking Oil 1L: too much on the shelf",
      insight: "At the current pace this stock lasts 94 days, well past your 60-day target. That money could be used elsewhere.",
      lasts: "Stock lasts",
      target: "Your target",
      days: "{count} days",
      gaugeAria: "Stock lasts {value} days against a {target}-day target",
    },
    stockAge: {
      label: "Slow-moving stock",
      title: "Shampoo 400ml has barely sold",
      insight: "Consider a promotion or bundle to free up shelf space.",
      unit: "days",
      caption: "on the shelf since the last delivery",
    },
    supplier: {
      label: "Supplier",
      title: "Instant Noodles supplier at a glance",
      rows: {
        main: "Main supplier",
        delivery: "Delivery time",
        minimum: "Minimum order",
        cost: "Cost",
        yearly: "Bought per year",
      },
      values: {
        main: "Sunrise Distribution",
        delivery: "7 days",
        minimum: "150 packs",
        cost: "$0.42 / pack",
        yearly: "~9,100 packs",
      },
    },
  },

  reports: {
    title: "Reports that answer business questions.",
    items: [
      { question: "Are my sales performing?", report: "Financial & Sales Reports" },
      { question: "Am I purchasing too much?", report: "Purchase vs Sales" },
      { question: "Which products are sitting too long?", report: "Stock Age" },
      { question: "Where is my inventory at risk?", report: "Overstock Risk" },
      { question: "Are my suppliers increasing prices?", report: "Purchase Price Increase" },
      { question: "When should I reorder?", report: "Reorder Recommendation" },
      { question: "Can my business sustain its current operation?", report: "Financial Intelligence" },
    ],
  },

  financial: {
    title: "Understand the financial health of your business.",
    subtitle:
      "See whether you're really making money, where every dollar goes and what to watch, without reading an accounting report.",
    healthTitle: "How is the business doing this month?",
    needsAttention: "Needs attention",
    healthSummary: "Profitable, but cash is getting tight because stock is building up.",
    healthStats: { kept: "Kept from each sale", covered: "Running costs covered", cash: "Cash in hand" },
    breakdownTitle: "Where your $28,000 in sales went",
    breakdownAria: "Product cost 78%, running costs 17.5%, profit 4.5%",
    breakdown: {
      cost: { label: "Product cost", detail: "What you paid suppliers for what you sold" },
      running: { label: "Running costs", detail: "Rent, staff, electricity" },
      profit: { label: "Profit you keep", detail: "What's left for the business" },
    },
    metrics: {
      sales: "Sales",
      grossProfit: "Gross profit",
      netProfit: "Net profit",
      runningCosts: "Running costs",
      stockValue: "Stock value",
      cash: "Cash in hand",
    },
    noChange: "No change",
    vsLastMonth: "vs last month",
    insightsTitle: "What MarketChain tells you",
    priority: { MEDIUM: "MEDIUM", GOOD: "GOOD" },
    insights: {
      cash: {
        title: "Your cash is turning into stock",
        text: "Cash fell from $16,300 to $9,400 while stock on the shelf grew by $8,160. Slow down purchasing until it sells.",
      },
      margin: {
        title: "You keep less from each sale",
        text: "Gross margin slipped from 23.5% to 22.0%, mostly because supplier prices went up, like Fresh Milk at +11%.",
      },
      covered: {
        title: "Your running costs are covered",
        text: "Gross profit of $6,160 covers this month's $4,900 in rent, staff and bills, leaving $1,260 profit.",
      },
    },
  },

  workflow: {
    simulationLink: "See the whole supply chain in action",
    title: "From transaction to decision.",
    subtitle: "Every sale and purchase you record adds to a bigger picture. MarketChain turns that picture into clear next steps.",
    step: "Step {number}",
    stages: {
      record: {
        title: "You run your store as usual",
        description: "Every sale at the counter, delivery from a supplier and stock count is recorded once.",
        inputs: ["Sales", "Purchases", "Stock", "Expenses"],
        exampleLabel: "Today",
        rows: {
          sold: "Instant Noodles sold",
          left: "Left on the shelf",
          delivery: "Supplier delivery time",
        },
        values: { sold: "25 packs", left: "120 packs", delivery: "7 days" },
      },
      connect: {
        title: "MarketChain connects the dots",
        description: "Sales, stock, supplier and cost data are linked automatically, so you don't have to do the math.",
        inputs: ["Sales pace", "Days of stock", "Lead time", "Cost changes"],
        exampleLabel: "MarketChain notices",
        example: "120 packs ÷ 25 a day ≈ **5 days left**, but the next delivery takes **7 days**.",
      },
      decide: {
        title: "You make the call",
        description: "You get a clear signal and a suggested action, and you decide what to do.",
        inputs: ["Reorder", "Adjust prices", "Run a promotion", "Hold purchases"],
        exampleLabel: "Your decision",
        example: "**Order 230 packs today** and avoid 2 days of empty shelves.",
      },
    },
  },

  sme: {
    title: "Built for the people running the business.",
    subtitle:
      "MarketChain is designed for business owners who don't necessarily have financial analysts, data analysts, inventory specialists, procurement teams, or a large IT department. MarketChain makes business information understandable.",
    comparisons: [
      { technical: "Inventory turnover ratio: 4.2", plain: "Your inventory is moving at a healthy pace." },
      {
        technical: "Stock = 1,200 units",
        plain: "You have approximately 72 days of inventory based on recent sales velocity.",
      },
    ],
  },

  benefits: {
    title: "Simple enough for everyday operations. Powerful enough for better decisions.",
    subtitle: "Your team records the daily work. MarketChain turns that same work into answers for the owner, with nothing extra to enter.",
    everyday: {
      eyebrow: "For your team, every day",
      title: "Simple to run",
      items: {
        sale: { title: "Ring up a sale", description: "Sell at the counter and stock updates by itself." },
        delivery: {
          title: "Receive a delivery",
          description: "Check in what the supplier brought, along with the cost you paid.",
        },
        count: { title: "Count your stock", description: "Compare what's on the shelf with what the system expects." },
        expense: { title: "Record an expense", description: "Log rent, staff and bills so profit is always up to date." },
      },
    },
    decisions: {
      eyebrow: "For you, the owner",
      title: "Clear answers",
      items: {
        reorder: { title: "Know what to reorder", description: "Instant Noodles run out in 5 days. Order 230 packs today." },
        cash: { title: "See where cash is stuck", description: "Cooking Oil has 94 days of stock against a 60-day target." },
        cost: { title: "Catch cost increases", description: "Fresh Milk costs 11% more. Review your selling price." },
        profit: {
          title: "Know if you're making money",
          description: "$6,160 gross profit covers $4,900 in running costs, leaving $1,260.",
        },
      },
    },
  },

  runYourWay: {
    eyebrow: "Run it your way",
    title: "On your own computer, or in the cloud.",
    subtitle: "Start free on your PC and keep working without internet. Move to the cloud when your business grows.",
    reasons: {
      offline: { title: "Keeps selling offline", text: "Internet down? Your POS, stock and sales keep working." },
      data: { title: "Your data stays with you", text: "Everything is stored on your own computer." },
      fee: { title: "No monthly fee", text: "Start free. Pay once for a bigger plan only if you need it." },
      upgrade: { title: "Upgrade without reinstalling", text: "A license file unlocks more features. Your data stays put." },
    },
    options: {
      local: {
        eyebrow: "On your computer",
        title: "Free, Starter & Standard",
        text: "Install MarketChain on your PC or shop server and run it without internet.",
        points: ["Free plan for a small stall", "Starter and Standard: pay once, no monthly fee", "Works fully offline"],
        cta: "Download free",
      },
      cloud: {
        eyebrow: "In the cloud",
        title: "Cloud Starter & Business",
        text: "We host it for you, with backup and access from anywhere.",
        points: ["Automatic cloud backup", "Check your business from your phone", "Multiple branches and stock transfers"],
        cta: "Start free trial",
      },
    },
    seePricing: "See pricing",
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Simple pricing. Start free.",
    subtitle:
      "Install MarketChain on your own computer and work offline, or use it in the cloud. Upgrade only when your business needs more.",
    deploymentAria: "Where do you want to run MarketChain?",
    deployment: {
      LOCAL: { label: "Install on my PC", description: "Works offline. Your data stays on your computer." },
      CLOUD: { label: "Use in the cloud", description: "Backup, remote access and multiple branches." },
    },
    billingAria: "Billing period",
    monthly: "Monthly",
    annual: "Annual · 2 months free",
    currencyNote: "Prices in {currency}. Taxes may apply.",
    localNote: " Every offline plan is the same installer: a license file unlocks more without reinstalling.",
    updatesAfter: ", then {price}/year if you want newer versions",
    compareAll: "Compare all features",
    hideAll: "Hide features",
    faqTitle: "Pricing questions",
    saveMonths: " · save {count} months",
    oneTime: "one-time",
    perLocation: "/ location / {period}",
    year: "year",
    month: "month",
    matrixCaption: "Feature comparison of MarketChain plans",
    feature: "Feature",
    local: "Local",
    cloud: "Cloud",
    included: "Included",
    notIncluded: "Not included",
    /**
     * Translations of the plan, feature-matrix and FAQ text in config/pricing.ts,
     * keyed by the English text. English needs no entries; a missing entry
     * falls back to the English text.
     */
    text: {} as Record<string, string>,
  },

  pages: {
    download: {
      title: "Download Free POS Software for Windows & macOS",
      socialTitle: "Download MarketChain — free offline POS",
      description:
        "Download MarketChain: free POS software that runs offline on your own Windows or Mac computer. No card, no time limit.",
    },
    license: {
      title: "Starter and Standard Licenses — Offline POS, Pay Once",
      socialTitle: "MarketChain Starter and Standard — one-time purchase",
      description:
        "Upgrade the free MarketChain app with a one-time license. Starter adds stock tracking, customers, invoices and expenses. Standard adds staff accounts, promotions, purchasing and more. Keep your data.",
    },
    requestDemo: {
      title: "Request a Guided Demo",
      socialTitle: "Request a guided MarketChain demo",
      description:
        "Book a guided MarketChain demo. See how POS, inventory, purchasing and business reports work for your shop, café or restaurant.",
    },
    signup: {
      title: "Start Your Free Cloud Trial",
      socialTitle: "Start a free MarketChain cloud trial",
      description:
        "Create your MarketChain account and set up your business in minutes. Try POS, inventory, purchasing and reports in the cloud, or explore with demo data.",
    },
    onboarding: { title: "Set up your business" },
    docs: {
      title: "Setup Guides — Get Started with MarketChain POS & ERP",
      socialTitle: "MarketChain setup guides for cafés, phone shops, fashion and mini-marts",
      description:
        "Step-by-step guides to set up MarketChain for your business: store settings, items, stock, KHQR payments and printers, plus guides for cafés, phone shops, fashion and mini-marts.",
    },
    posPackages: {
      title: "POS Packages — Hardware and Software for Shops in Cambodia",
      socialTitle: "MarketChain POS packages — hardware + software",
      description:
        "Affordable MarketChain POS packages with receipt printer, cash drawer, scanner and touch POS. Free software, or a one-time Starter or Standard license. Delivery to Phnom Penh and provinces.",
    },
    simulation: {
      title: "Supply Chain Simulation — How Local Businesses Connect",
      socialTitle: "How one cup of coffee moves a whole market",
      description:
        "Follow milk from the farm to a café's customers in an interactive simulation. See how orders, goods and money connect local businesses, and where MarketChain helps.",
    },
  },

  breadcrumbs: { home: "Home", download: "Download", license: "Licenses", posPackages: "POS Packages", docs: "Guides", simulation: "Simulation" },

  docs: {
    eyebrow: "Setup guides",
    title: "Set up MarketChain for your business",
    subtitle:
      "Start with the steps every business needs, then follow the guide for your type of shop: what to switch on, what to enter, and in which order.",
    startHere: "Start here",
    playbooksTitle: "Guides by business type",
    playbooksSubtitle: "Only what is different for your shop. Finish Getting started first.",
    minutes: "{minutes} min read",
    forLabel: "For",
    readGuide: "Read the guide",
    otherTypesTitle: "Don't see your business?",
    otherTypesText:
      "Pharmacies, hardware and auto-parts stores follow Getting started and the Mini-mart guide. More guides are on the way.",
    edition: { desktop: "Desktop app", cloud: "Cloud" },
    editionNote: "Sections marked **Desktop app** are for the MarketChain desktop app, which works offline on your own computer.",
    menuNote: "",
    plan: "Plan",
    planNote: "On the desktop app, sections marked **Starter** or **Standard** need that plan. Everything else works on Free.",
    planLink: "Compare plans",
    onThisPage: "On this page",
    allGuides: "All guides",
    nextGuide: "Next guide",
    where: "Where",
    tip: "Tip",
    warning: "Important",
    screenshotSoon: "Screenshot coming soon",
    screenshotTodo: "Screenshot placeholder",
    helpTitle: "Need a hand with setup?",
    helpText: "Our team can walk you through MarketChain for your business.",
    helpCta: "Request a guided demo",
    downloadCta: "Download the desktop app",
  },


  standalone: { backToPricing: "Back to pricing", backToSite: "Back to site" },

  notify: {
    notConfigured: "Release notifications are being set up. Please check back soon.",
    thanks: "Thanks. We will email you as soon as it is ready.",
    invalidEmail: "Enter a valid email address.",
    saveFailed: "We could not save your request. Please try again later.",
    email: "Email",
    placeholder: "you@business.com",
    saving: "Saving...",
    notifyMe: "Notify me",
  },

  platformDownloads: {
    mobileNote:
      "MarketChain is a desktop app. Open this page on your Windows, Mac or Linux computer to install it.",
    yourComputer: "Your computer",
    downloadAria: "Download for {name} ({fileType})",
    download: "Download {fileType}",
    comingSoon: "Coming soon",
    fileDescriptions: { WINDOWS: "Windows installer", MACOS: "macOS disk image", LINUX: "Linux AppImage" },
  },

  phoneApp: {
    title: "MC Shop on your phone",
    text: "Run your shop from one phone, even without internet.",
    needs: "Needs a setup file from the desktop app: Settings › Mobile Devices › Export setup file. From the Starter plan.",
    open: "Open MC Shop",
    scan: "Scan with your phone",
    qrAlt: "QR code that opens MC Shop at marketchain-shop.pages.dev",
  },

  download: {
    eyebrow: "Free plan",
    title: "Install MarketChain free on your computer",
    subtitle: "Run POS, items and basic sales reports for one small shop. Free forever, no account and no card required.",
    checksumBefore: "Verify the SHA-256 checksum on the",
    checksumLink: "releases page",
    checksumAfter: "before installing.",
    onlyHere: "Only download MarketChain from this page.",
    comingSoonTitle: "Installers are coming soon.",
    comingSoonText: "Leave your email and we will tell you when they are ready.",
    tryToday: "Want to try MarketChain today?",
    tryTodayLink: "Explore the online demo",
    benefits: {
      offline: { title: "Works offline", text: "Keep selling during internet outages. Everything runs on your computer." },
      data: { title: "Your data, your device", text: "Your products and sales stay on your own machine." },
      upgrade: { title: "Upgrade without reinstalling", text: "Add a Starter or Standard license file later to unlock more features. Your data stays." },
    },
    howTitle: "How it works",
    steps: [
      "Download the installer for your computer.",
      "Run the installer and open MarketChain.",
      "Enter your business name and choose your business type.",
      "Add your products and start selling.",
    ],
    requirements: "System requirements will be published with the first release.",
    moreTitle: "Need more than the free plan?",
    moreText: "Starter adds stock tracking, customers, invoices, expenses and Excel export. Standard adds staff accounts, promotions, purchasing and expiry dates.",
    moreCta: "See Starter and Standard",
  },

  license: {
    eyebrow: "Starter and Standard",
    title: "Pay once, keep it offline",
    subtitle: "Each license is for one computer and does not expire.",
    oneTime: "one-time",
    salesSoonTitle: "License sales open soon.",
    salesSoonText: "Leave your email and we will tell you when you can buy a license.",
    upgradeTitle: "Already using the free plan?",
    upgradeText:
      "Every plan is the same app. Open your license file in the app you already have and the features of your plan switch on. There is nothing to reinstall, and your products, sales and inventory stay where they are.",
    activateTitle: "Activate without internet",
    steps: {
      code: { title: "1. Get the device code", text: "In the app, open System Settings › License. Copy the code or take a photo of the QR code." },
      send: { title: "2. Send it to us", text: "Use any phone. We send back a license file made for that computer." },
      file: { title: "3. Open the file", text: "Bring the file to the computer, by USB drive for example, and choose it in the app." },
    },
    updatesNote:
      "Updates are included for one year. After that, your version keeps working forever. Renew updates whenever you want new features. Price a year: {prices}.",
    notTried: "Haven't tried MarketChain yet?",
    notTriedLink: "Start with the free plan",
  },

  requestDemo: {
    eyebrow: "MarketChain demo",
    title: "Request a guided demo",
    subtitleForm:
      "Tell us about your business and what you would like to see. We will follow up to arrange a walkthrough.",
    subtitleContacts: "Choose a contact option below to arrange a walkthrough.",
    subtitleNone: "Guided demo requests are being set up. You can still explore MarketChain with demo data.",
    unavailableWithContacts: "The online request form is not available yet. You can use a contact option below or",
    unavailableNone: "Guided demo requests are not available yet. You can still",
    tryYourself: "try a demo yourself",
    sent: "Your request was sent. We will contact you by email.",
    name: "Your name",
    businessName: "Business name",
    email: "Email",
    message: "What would you like to see?",
    optional: "(optional)",
    invalid: "Enter your name, a valid email, and business name.",
    sendFailed: "We could not send your request. Please try again later.",
    sending: "Sending request...",
    submit: "Request demo",
    contactTitle: "Contact options",
    contactText: "Available channels can help you arrange a demo. Other chat options are coming soon.",
    chat: "Chat with us",
    comingSoon: "Coming soon",
    contactLabels: { messenger: "Messenger", telegram: "Telegram", whatsapp: "WhatsApp", email: "Email" },
  },

  onboarding: {
    eyebrow: "MarketChain onboarding",
    steps: ["Account", "Business", "Type", "Experience"],
    back: "Back",
    continue: "Continue",
    working: "Working...",
    editAccount: "Edit account details",
    credentialsLost: "Your account details were lost after a refresh. Re-enter them to continue.",
    incompleteResponse: "Registration response was incomplete. Please check your account before retrying.",
    signup: {
      titleDemo: "Try MarketChain with demo data",
      title: "Create your MarketChain account",
      subtitleDemo:
        "Enter your account details, then choose your business type. Your account will be created when you confirm the demo.",
      subtitle: "Enter your account details. We will create your account when you confirm your business setup.",
      orEmail: "or use email",
      opening: "Opening...",
      email: "Email",
      emailPlaceholder: "you@example.com",
      password: "Password",
      passwordPlaceholder: "Minimum 8 characters",
      note: "Your account will be created after you confirm the business setup.",
      errors: {
        email: "Enter your email address.",
        password: "Use at least 8 characters for your password.",
        social: "Unable to start social signup.",
      },
    },
    business: {
      title: "Tell us about your business",
      subtitle: "We'll personalize MarketChain based on how your business works.",
      label: "Business Name",
      placeholder: "Brown Coffee House",
      errors: { required: "Enter your business name.", tooLong: "Business name must be 120 characters or fewer." },
    },
    businessType: {
      title: "What type of business do you run?",
      subtitle: "Choose the option that best describes your business.",
      loading: "Loading business types…",
      loadingAria: "Loading business types",
      loadFailed: "Unable to load business types.",
      tryAgain: "Try again",
      required: "Choose the option that best describes your business.",
    },
    experience: {
      title: "How would you like to get started?",
      subtitle: "Choose the easiest way to start using MarketChain.",
      recommended: "Recommended",
      options: {
        DEMO: {
          title: "Explore with Demo Data",
          description:
            "Explore MarketChain with realistic sample products, sales, inventory, purchases, and business reports.",
        },
        FRESH: {
          title: "Start Fresh",
          description: "Start with a clean workspace and set up your real business information.",
        },
        IMPORT: {
          title: "Import Existing Data",
          description: "Bring your existing products and inventory into MarketChain.",
        },
      },
      previewDemo: "Preview demo",
      createImport: "Create account and import workspace",
      create: "Create account and workspace",
      required: "Choose how you would like to get started.",
      incomplete: "Complete your business name and business type before creating a workspace.",
      missingToken: "Registration succeeded, but the sign-in token was missing. Please contact support before continuing.",
      createFailed: "Unable to create your workspace.",
    },
    demoPreview: {
      title: "Preview your demo workspace",
      subtitle: "Review the sample data MarketChain will request from the backend for your selected business type.",
      chooseFirst: "Choose a business type before previewing demo data.",
      chooseType: "Choose business type",
      products: "Products",
      ingredients: "Ingredients",
      features: "Included Features",
      separate: "Demo data is separate from your real business data.",
      creating: "Creating demo...",
      createFailed: "Unable to create your demo workspace.",
    },
    complete: {
      demoReady: "Your demo is ready",
      accountReady: "Your account is ready",
      fresh: "Your account and workspace are ready. Continue in MarketChain to set up your business.",
      demoNotReady:
        "Your account was created, but the demo is not confirmed ready. Sign in to the MarketChain App to check its status.",
      created:
        "Your business workspace was created. Sign in to the MarketChain App with the email and password you entered to continue.",
      continueSetup: "Continue setup",
      openApp: "Open MarketChain App",
      back: "Back to MarketChain",
    },
    /** Shown instead of the service's English fallback messages (see OnboardingApiError.kind). */
    api: {
      notConfigured: "Onboarding API is not configured yet. Set NEXT_PUBLIC_MARKETCHAIN_API_URL.",
      requestFailed: "MarketChain onboarding request failed.",
      invalidBusinessTypes: "Business types response was invalid.",
      noBusinessTypes: "No supported business types are available right now.",
      socialNotConfigured: "Social signup is not configured yet. Set NEXT_PUBLIC_MARKETCHAIN_API_URL.",
    },
    /**
     * Names and descriptions for business type codes, overriding the backend's
     * English text. English shows the backend text, so it needs no entries.
     */
    businessTypes: {} as Record<string, { label: string; description: string }>,
    /**
     * Translations of the demo preview text in config/business-type-preview.ts,
     * keyed by the English text. A missing entry falls back to English.
     */
    previewText: {} as Record<string, string>,
  },

  posPackages: {
    eyebrow: "POS Packages",
    title: "Everything you need to start selling",
    subtitle:
      "Hardware and MarketChain software in one package, set up and ready to sell. Start small and add more devices as your business grows.",
    heroImageAlt: "Dual-screen POS terminal",
    choose: "Choose a package",
    hardwareFrom: "Hardware from",
    priceNote: "Final price depends on the models in stock.",
    included: "Included hardware",
    softwareLabel: "Software",
    softwareValue: "Free, Starter (+{starter}) or Standard (+{standard}), one-time. The cash drawer needs Starter or Standard.",
    recommended: "Recommended",
    ask: "Ask about this package",
    packages: {
      STARTER_KIT: {
        name: "Starter Kit",
        fit: "Shops that already have a laptop or PC",
        description: "Turn the computer you own into a full checkout. Pay only for the devices you are missing.",
      },
      SHOP: {
        name: "Shop Package",
        fit: "Shops starting without a computer",
        description: "A complete checkout counter: touch POS, receipt printer, cash drawer and scanner.",
      },
      MART: {
        name: "Mart Package",
        fit: "Busy mini-marts and restaurants",
        description: "A dual-screen counter with a customer display, fast QR scanning and shelf labels.",
      },
    },
    hardware: {
      touchPos: "15.6\" touch POS terminal",
      dualScreenPos: "Dual-screen POS with customer display",
      receiptPrinter: "80mm receipt printer",
      cashDrawer: "Cash drawer",
      barcodeScanner: "Barcode scanner",
      qrScanner: "2D / QR code scanner",
      labelPrinter: "Barcode label printer",
    },
    ownDevice: {
      title: "Already have a computer?",
      text: "Start with $0 hardware. Install MarketChain free on your Windows or Mac computer and add devices later.",
      cta: "Download free",
    },
    software: {
      title: "Choose your software",
      subtitle: "Start free and upgrade with a license file. Your data stays.",
      free: { name: "Free", price: "$0", text: "POS, items and basic reports for one user.", cta: "Download" },
      starter: { name: "Starter", price: "{price} one-time", text: "Adds stock tracking, the cash drawer, your logo on receipts, customers, invoices and expenses.", cta: "See Starter" },
      standard: { name: "Standard", price: "{price} one-time", text: "Adds unlimited users and phones, promotions, purchasing, expiry dates and IMEI numbers.", cta: "See Standard" },
    },
    services: {
      title: "We deliver and help you set up",
      items: {
        delivery: { title: "Delivery nationwide", text: "Delivery to Phnom Penh and all provinces." },
        setup: { title: "Setup help", text: "We install MarketChain and connect your printer, drawer and scanner." },
        training: { title: "Staff training", text: "Learn to sell, receive stock and read reports in one session." },
        support: { title: "Local support", text: "Get help in Khmer or English when you need it." },
      },
    },
    cta: {
      title: "Not sure which package fits?",
      text: "Tell us about your shop and we will recommend the right setup.",
      contact: "Talk to us",
      pricing: "See software pricing",
    },
  },

  simulation: {
    title: "See how one cup of coffee moves a whole market",
    subtitle:
      "A farmer, a factory, a wholesaler, a driver, a café and its customers all depend on each other. Run the café yourself for a week and see how your decisions reach everyone.",
    tabs: { label: "Ways to explore", live: "Run the café", story: "Step-by-step story" },
    live: {
      clock: "Day {day} · {time}",
      cartons: "{count} cartons",
      rain: "Heavy rain",
      festival: "Festival",
      pause: "Pause",
      play: "Play",
      fast: "Faster",
      start: {
        title: "You run the café for one week",
        text: "Customers arrive every hour. Order milk before it runs out, but not too much, because fresh milk only keeps for four days.",
        choose: "Choose how you run the café",
        withSystem: { name: "With MarketChain", text: "See your exact stock, sales pace and when to order." },
        without: { name: "Without MarketChain", text: "Look in the fridge and guess, as many shops do." },
        button: "Open the café",
      },
      order: {
        title: "Order milk from the wholesaler",
        text: "Delivery takes about 2 days. You pay when the milk arrives.",
        noCash: "Not enough cash",
        suggested: "Suggested",
      },
      office: {
        question: "The office wants 40 coffees on day 4 at 09:00. It pays $80, but you need 8 cartons of milk ready.",
        accept: "Accept the order",
        decline: "Say no",
      },
      status: {
        titleSystem: "Your MarketChain screen",
        titleGuess: "What you can see",
        stock: "Milk in stock",
        pace: "Average day",
        paceValue: "{cups} coffees, {cartons} cartons",
        lasts: "Milk will last",
        days: "{days} days",
        incoming: "On the way",
        fridge: "The fridge looks",
        looks: { full: "Quite full", half: "About half full", low: "Nearly empty", empty: "Empty" },
        cash: "Cash",
        missed: "Coffees not sold",
        guessNote: "You have no stock count or sales pace. When should you order, and how much?",
        orderNow: "Order {cartons} cartons now, before the milk runs out.",
        fine: "No order needed right now. Watch the messages for news that could change sales.",
      },
      messagesTitle: "Messages",
      messagesEmpty: "When the café opens, you will hear from customers, the wholesaler, the driver and the neighbours here.",
      senders: {
        you: "You",
        wholesaler: "Wholesaler",
        factory: "Milk factory",
        farm: "Dairy farm",
        driver: "Driver",
        customer: "Customer",
        neighbour: "Neighbour",
        office: "Office nearby",
        staff: "Café staff",
      },
      messages: {
        welcome: "Good morning! We are open. There are {cartons} cartons of milk in the fridge.",
        order: "Hello! Please send me {cartons} cartons of milk.",
        orderAccepted: "OK! It should arrive in about {days} days. Please pay ${cost} on delivery.",
        restock: "To the factory: my shelves are getting low. Please send {cartons} cartons.",
        milkNeeded: "To the farm: we need more fresh milk today, please.",
        restocked: "To the wholesaler: your milk has arrived. Your shelves are full again.",
        waiting: "Sorry, I don't have enough milk. I am waiting for the factory, so your order will be late.",
        driving: "I have your {cartons} cartons and I am on the road.",
        rain: "The rain is very heavy today. Any delivery on the road will be slow.",
        delivered: "I'm here! {cartons} cartons delivered.",
        paid: "I received ${cost}. Thank you! Now I can pay the factory, and they can pay the farm.",
        noCoffee: "No milk coffee today? I'll try the shop next door.",
        spoiled: "{cartons} cartons were too old, so we had to throw them away.",
        festival: "Have you heard? The festival starts on day {day} and lasts two days. The street will be full!",
        officeAsk: "Can you make {cups} coffees for our meeting tomorrow at 09:00?",
        officeYes: "Yes, we will have them ready.",
        officeNo: "Sorry, we can't this time.",
        officeThanks: "All {cups} coffees were ready. Everyone loved them, thank you!",
        officeSad: "You promised {cups} coffees, but there was no milk. We had to buy them somewhere else.",
      },
      report: {
        title: "Your week is over",
        great: "Excellent! Almost every customer got their coffee, and your suppliers had steady work.",
        good: "A good week, but some customers left without coffee. Ordering a little earlier would have helped.",
        hard: "A hard week. The milk ran out and many customers went next door.",
        sold: "Coffees sold",
        missed: "Coffees not sold",
        wasted: "Milk thrown away",
        earned: "Sales minus milk cost",
        sameWithout: "Same week, without MarketChain",
        sameWith: "Same week, with MarketChain",
        newWeek: "Try a new week",
      },
    },
    scenarioLabel: "Choose a situation",
    scenarios: {
      normal: { name: "Normal week", text: "Steady sales, and the delivery is on time." },
      busy: { name: "Busy holiday", text: "Many more customers than usual." },
      late: { name: "Late delivery", text: "Heavy rain holds up the truck." },
    },
    actors: {
      farm: "Dairy farm",
      factory: "Milk factory",
      wholesaler: "Wholesaler",
      delivery: "Delivery",
      cafe: "Café",
      customers: "Customers",
    },
    flows: { goods: "Goods", information: "Orders", money: "Money" },
    day: "Day {day}",
    stepOf: "Step {step} of {total}",
    realLife: "In real life",
    inMarketChain: "In the café's MarketChain",
    back: "Back",
    next: "Next",
    restart: "Start again",
    counters: {
      stock: "Café milk stock",
      cartons: "{count} cartons",
      sales: "Coffee sales so far",
      missed: "Coffees not sold",
      paid: "Paid to wholesaler",
    },
    steps: {
      sell: {
        short: "Sell",
        title: "Customers buy coffee",
        realLife: {
          normal: "Neighbours, students and office workers buy {coffees} coffees today. The café earns ${daySales}.",
          busy: "It is a holiday and families are out. The café sells {coffees} coffees today and earns ${daySales}.",
          late: "Neighbours, students and office workers buy {coffees} coffees today. The café earns ${daySales}.",
        },
        system: {
          normal: "Each sale is recorded at the counter. The recipe takes the milk out of stock: {used} cartons used, {left} left.",
          busy: "Each sale is recorded at the counter. The recipe takes the milk out of stock: {used} cartons used, {left} left.",
          late: "Each sale is recorded at the counter. The recipe takes the milk out of stock: {used} cartons used, {left} left.",
        },
      },
      signal: {
        short: "Notice",
        title: "The café sees milk running low",
        realLife: {
          normal: "The fridge still looks full, so it is easy to forget to order. The owner checks the numbers instead.",
          busy: "The team is too busy serving to count the fridge. The owner checks the numbers instead.",
          late: "The fridge still looks full, so it is easy to forget to order. The owner checks the numbers instead.",
        },
        system: {
          normal: "{left} cartons will last {daysLeft} days. The wholesaler needs {leadDays} days to deliver, so today is a good day to order.",
          busy: "At this speed, {left} cartons will last only {daysLeft} days. The wholesaler needs {leadDays} days, so the café may run out.",
          late: "{left} cartons will last {daysLeft} days. The wholesaler needs {leadDays} days to deliver, so ordering today should be enough.",
        },
      },
      order: {
        short: "Order",
        title: "The café orders from the wholesaler",
        realLife: {
          normal: "The owner calls or messages the wholesaler and agrees on {order} cartons, enough for one week.",
          busy: "The owner calls the wholesaler and asks for {order} cartons, a bigger order to match holiday sales.",
          late: "The owner calls or messages the wholesaler and agrees on {order} cartons, enough for one week.",
        },
        system: {
          normal: "A purchase order records the supplier, the quantity and the cost: {order} cartons for ${payCafe}.",
          busy: "A purchase order records the supplier, the quantity and the cost: {order} cartons for ${payCafe}.",
          late: "A purchase order records the supplier, the quantity and the cost: {order} cartons for ${payCafe}.",
        },
      },
      upstream: {
        short: "Pass it on",
        title: "One order becomes many",
        realLife: {
          normal: "The wholesaler can fill this order, but its own shelves are now lower. It orders from the factory, and the factory asks the farm for more milk.",
          busy: "Many cafés are ordering more at once. The wholesaler asks the factory for extra, and the factory asks the farm for more milk.",
          late: "The wholesaler can fill this order, but its own shelves are now lower. It orders from the factory, and the factory asks the farm for more milk.",
        },
        system: {
          normal: "The café's order stays open until the milk arrives, so everyone on the team knows it is on the way.",
          busy: "The café's order stays open until the milk arrives, so everyone on the team knows it is on the way.",
          late: "The café's order stays open until the milk arrives, so everyone on the team knows it is on the way.",
        },
      },
      supply: {
        short: "Produce",
        title: "The farm and factory refill the chain",
        realLife: {
          normal: "The farm sends fresh milk. The factory packs it and restocks the wholesaler. Farmers, factory staff and drivers all have work.",
          busy: "The farm and factory work longer hours to restock the wholesaler. Holiday sales in the city become income in the countryside.",
          late: "The farm and factory restock the wholesaler as usual, but heavy rain is starting to flood the road to the café.",
        },
        system: {
          normal: "The café keeps selling, and its stock keeps going down with every cup.",
          busy: "The café keeps selling quickly, and the stock figure shows the milk will run out before the delivery.",
          late: "The café keeps selling, and its stock keeps going down with every cup.",
        },
      },
      deliver: {
        short: "Deliver",
        title: "The milk reaches the café",
        realLife: {
          normal: "The driver arrives on day {arrivalDay}, as promised. The café still has {beforeArrival} cartons, so no customer was turned away.",
          busy: "The driver arrives on time on day {arrivalDay}, but the milk had already run out. The café could not make {missed} coffees.",
          late: "The truck arrives on day {arrivalDay}, two days late. The milk ran out while the café waited, and it could not make {missed} coffees.",
        },
        system: {
          normal: "Staff count the cartons and receive the order. Stock goes from {beforeArrival} to {afterArrival} cartons.",
          busy: "Staff count the cartons and receive the order. Stock goes from {beforeArrival} to {afterArrival} cartons.",
          late: "Staff count the cartons and receive the order. Stock goes from {beforeArrival} to {afterArrival} cartons.",
        },
      },
      pay: {
        short: "Pay",
        title: "Money travels back up the chain",
        realLife: {
          normal: "The café pays the wholesaler ${payCafe}. For the same milk, the wholesaler pays the factory ${payWholesaler} and the factory pays the farm ${payFactory}.",
          busy: "The café pays the wholesaler ${payCafe}. For the same milk, the wholesaler pays the factory ${payWholesaler} and the factory pays the farm ${payFactory}.",
          late: "The café pays the wholesaler ${payCafe}. For the same milk, the wholesaler pays the factory ${payWholesaler} and the factory pays the farm ${payFactory}.",
        },
        system: {
          normal: "The ${payCafe} is recorded against the purchase, so the owner knows what the milk really cost.",
          busy: "The ${payCafe} is recorded against the purchase, so the owner knows what the milk really cost.",
          late: "The ${payCafe} is recorded against the purchase, so the owner knows what the milk really cost.",
        },
      },
      learn: {
        short: "Improve",
        title: "The café plans the next order better",
        realLife: {
          normal: "Ordering on time kept customers happy and gave the wholesaler, factory and farm steady work.",
          busy: "Running out cost the café ${missedSales} in sales. Next holiday, the owner will order earlier and tell the wholesaler in advance.",
          late: "Running out cost the café ${missedSales} in sales. The owner decides to keep a few extra days of milk in the rainy season.",
        },
        system: {
          normal: "Reports show ${totalSales} in coffee sales over {arrivalDay} days, next to the cost of the milk.",
          busy: "Reports show ${totalSales} in sales over {arrivalDay} days and how much faster milk sold, so the next holiday order starts from real numbers.",
          late: "Reports show ${totalSales} in sales over {arrivalDay} days. The order and receiving dates show how long delivery really took.",
        },
      },
    },
    note: "This is a simplified example with sample numbers. Only the café uses MarketChain here. The other businesses are contacted by phone or message, as usual.",
    cta: {
      title: "Where does your business sit in the chain?",
      text: "Whether you sell, make or supply, start by keeping your own sales, stock and purchases in one place.",
      start: "Start free",
      demo: "Request a guided demo",
    },
  },

  cta: {
    title: "Know your business. Decide with confidence.",
    subtitle: "Bring sales, purchasing, inventory, and financial information together with MarketChain ERP.",
    startFree: "Start free",
    guidedDemo: "Request a guided demo",
    explore: "Explore MarketChain",
  },

  footer: {
    tagline: "Business management and intelligence for growing businesses.",
    columns: { product: "Product", company: "Company", legal: "Legal" },
    links: {
      product: "Product",
      intelligence: "Intelligence",
      features: "Features",
      pricing: "Pricing",
      posPackages: "POS Packages",
      simulation: "Simulation",
      docs: "Guides",
      company: "Company",
      contact: "Contact",
      privacy: "Privacy",
      terms: "Terms",
    },
    rights: "© {year} MarketChain ERP. All rights reserved.",
  },
};

export default en;
