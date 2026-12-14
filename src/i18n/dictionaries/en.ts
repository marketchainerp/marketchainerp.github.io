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
    homeTitle: "MarketChain POS & ERP for Small Business | Free Offline Community Edition",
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
    title: "Free Community Edition",
    allPlatforms: "Windows · macOS · Linux",
    forPlatform: "For {name} · {fileType}",
    comingSoon: "{name} {fileType} · coming soon",
    mobile: "Desktop app · open on your computer",
    ariaLabel: "Download MarketChain Community Edition for {name} ({description}, {fileType})",
  },

  hero: {
    eyebrow: "ERP & Business Intelligence for Growing Businesses",
    title: "Run your business with clarity.",
    subtitle:
      "MarketChain ERP turns your sales, purchasing, inventory, and financial data into insights that help you make better business decisions.",
    tryDemo: "Try a demo",
    seeHow: "See how it works",
    cloudTrial: "Prefer the cloud? Start a free trial",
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
      fee: { title: "No monthly fee", text: "Start free. Pay once for Pro only if you need it." },
      upgrade: { title: "Upgrade without reinstalling", text: "A license key unlocks Pro. Your data stays put." },
    },
    options: {
      local: {
        eyebrow: "On your computer",
        title: "Community & Pro",
        text: "Install MarketChain on your PC or shop server and run it without internet.",
        points: ["Free Community Edition for one shop", "Pro License: one-time payment, every feature", "Works fully offline"],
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
    localNote: " Community and Pro are the same installer: a license key unlocks Pro features without reinstalling.",
    compareAll: "Compare all features",
    hideAll: "Hide features",
    faqTitle: "Pricing questions",
    saveMonths: " · save {count} months",
    oneTime: "one-time",
    perLocation: "/ location / {period}",
    year: "year",
    month: "month",
    matrixCaption: "Feature comparison of MarketChain editions",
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
      socialTitle: "Download MarketChain Community Edition — free offline POS",
      description:
        "Download MarketChain Community Edition: free POS and inventory software that runs offline on your own Windows or Mac computer. No card, no time limit.",
    },
    license: {
      title: "Pro License — One-Time Purchase for Offline POS & ERP",
      socialTitle: "MarketChain Pro License — one-time purchase",
      description:
        "Upgrade MarketChain Community Edition to Pro with a one-time license. Unlock every feature offline: full reports, multiple terminals and more. Keep your data.",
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
        "Affordable MarketChain POS packages with receipt printer, cash drawer, scanner and touch POS. Free Community software or a one-time Pro License. Delivery to Phnom Penh and provinces.",
    },
  },

  breadcrumbs: { home: "Home", download: "Download", proLicense: "Pro License", posPackages: "POS Packages", docs: "Guides" },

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
      "MarketChain Community Edition is a desktop app. Open this page on your Windows, Mac or Linux computer to install it.",
    yourComputer: "Your computer",
    downloadAria: "Download for {name} ({fileType})",
    download: "Download {fileType}",
    comingSoon: "Coming soon",
    fileDescriptions: { WINDOWS: "Windows installer", MACOS: "macOS disk image", LINUX: "Linux AppImage" },
  },

  download: {
    eyebrow: "Community Edition",
    title: "Install MarketChain free on your computer",
    subtitle: "Run POS, sales, inventory and basic reports for one shop. Free forever, no account and no card required.",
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
      data: { title: "Your data, your device", text: "Products, sales and inventory stay on your own machine." },
      upgrade: { title: "Upgrade without reinstalling", text: "Enter a Pro License key later to unlock every feature. Your data stays." },
    },
    howTitle: "How it works",
    steps: [
      "Download the installer for your computer.",
      "Run the installer and open MarketChain.",
      "Enter your business name and choose your business type.",
      "Add your products and start selling.",
    ],
    requirements: "System requirements will be published with the first release.",
    proTitle: "Need every feature offline?",
    proText: "A Pro License unlocks full intelligence, financial reports and multiple terminals.",
    proCta: "See Pro License",
  },

  license: {
    eyebrow: "Pro License",
    title: "Unlock every feature, offline",
    oneTime: "one-time",
    salesSoonTitle: "License sales open soon.",
    salesSoonText: "Leave your email and we will tell you when you can buy a Pro License.",
    upgradeTitle: "Already using Community Edition?",
    upgradeText:
      "Community and Pro are the same app. Enter your license key in your existing installation and Pro features switch on. There is nothing to reinstall, and your products, sales and inventory stay where they are.",
    activateTitle: "Activate with or without internet",
    methods: {
      online: { title: "Online", text: "Enter your key once while connected. After that, no internet is needed." },
      offline: { title: "Offline", text: "Scan a request code with any phone and type the activation code back in." },
      file: { title: "License file", text: "Import a license file from a USB drive." },
    },
    updatesNote:
      "Updates are included for one year. After that, your version keeps working forever. Renew updates for {price}/year whenever you want new features.",
    notTried: "Haven't tried MarketChain yet?",
    notTriedLink: "Start with the free Community Edition",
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
    softwareValue: "Community (free) or Pro License (+{price} one-time)",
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
      text: "Start with $0 hardware. Install the free Community Edition on your Windows or Mac computer and add devices later.",
      cta: "Download free",
    },
    software: {
      title: "Choose your software",
      subtitle: "Every package works with both editions. Start free and upgrade with a license key. Your data stays.",
      community: { name: "Community Edition", price: "Free", text: "POS, sales, inventory and basic reports for one shop.", cta: "Download" },
      pro: { name: "Pro License", price: "{price} one-time", text: "Every feature offline: full reports, intelligence and multiple terminals.", cta: "See Pro License" },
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
