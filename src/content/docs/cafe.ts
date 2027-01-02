import type { DocGuide } from "./types";

const cafe: DocGuide = {
  slug: "cafe",
  icon: "coffee",
  minutes: 15,
  en: {
    title: "Café & drink shop setup",
    summary: "Set up drink sizes, sugar and ice options, queue numbers and cup stickers, so orders are fast and the bar makes the right drink.",
    description:
      "How to set up MarketChain for a café: drink sizes, modifier groups for sugar, ice and extra shots, queue numbers, cup sticker printing and KHQR payment.",
    audience: "Cafés, tea and juice shops, bubble tea, bakeries with drinks",
    sections: [
      {
        id: "before",
        title: "Before you start",
        blocks: [
          { type: "p", text: "Finish the **Getting started** guide first: store details, exchange rate, printers and staff. This guide only covers what is different for a café." },
          { type: "p", text: "When you chose **Café** as your business type, MarketChain turned on three café features for you: **Modifiers**, **Cup stickers** and **Queue number**." },
          { type: "plan", text: "Drink options, cup stickers, queue numbers and drink sizes need **Standard**. On Free and Starter you can still sell drinks from the POS." },
        ],
      },
      {
        id: "features",
        title: "1. Check your café features",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Store Features" },
          {
            type: "list",
            items: [
              "**Modifiers (drink customizations):** sugar level, ice, extra shot, toppings.",
              "**Cup stickers:** one sticker per cup, printed after payment, for the bar to read.",
              "**Queue number:** a short number (#001, #002 …) on each sale for calling out orders. It starts again from 1 every day.",
            ],
          },
          { type: "image", id: "cafe-store-features", alt: "Café features turned on in Store Features", capture: "System Setting › Store Features with Modifiers, Cup stickers and Queue number turned on." },
        ],
      },
      {
        id: "menu-lists",
        title: "2. Prepare units, categories and sizes",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          {
            type: "list",
            items: [
              "**Units:** Cup for drinks, Piece for cakes and pastries, Bottle for bottled drinks.",
              "**Categories:** the tabs your cashier taps on the POS, such as Coffee, Tea, Smoothies, Bakery and Bottled Drinks. Keep it to 5–8 so they fit on one screen.",
              "**Item Option:** a **Size** option with Small, Medium and Large, if your drinks come in sizes.",
            ],
          },
        ],
      },
      {
        id: "drinks",
        title: "3. Add your drinks",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "Enter the drink name, such as Iced Latte, and its Khmer name.",
              "Choose the category Coffee and the unit Cup.",
              "If it comes in sizes, set **Item Option** to Variant and add a **Size** option with Small, Medium and Large. Each size gets its own price.",
              "Drinks are made to order, so turn off **Track Inventory for this Item**. Keep it on for bottled drinks and bakery items you count.",
              "Save, then add the next drink.",
            ],
          },
          {
            type: "table",
            head: ["Item", "Category", "Sizes and prices", "Track stock?"],
            rows: [
              ["Iced Latte", "Coffee", "S $2.00 · M $2.50 · L $3.00", "No"],
              ["Matcha Latte", "Tea", "M $2.75 · L $3.25", "No"],
              ["Butter Croissant", "Bakery", "One price $1.50", "Yes"],
              ["Bottled Water", "Bottled Drinks", "One price $0.50", "Yes"],
            ],
          },
          { type: "plan", text: "Sizes need **Standard**. On Free and Starter, add each size as its own item, such as Iced Latte M. Tracking stock needs **Starter**." },
          { type: "image", id: "cafe-drink-variants", alt: "Drink item with size variants", capture: "Inventory › Items, editing Iced Latte with Small, Medium and Large variants and their prices." },
        ],
      },
      {
        id: "modifiers",
        title: "4. Create modifier groups",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management › Modifier Groups" },
          { type: "p", text: "A modifier group is a question the cashier asks for each drink. Create each group once and use it on many drinks." },
          {
            type: "table",
            head: ["Group", "Options", "Rule"],
            rows: [
              ["Sugar level", "0% · 25% · 50% · 75% · 100% (default)", "Required, choose one"],
              ["Ice level", "No ice · Less ice · Normal (default)", "Required, choose one"],
              ["Extra shot", "+1 shot (+$0.50)", "Optional"],
              ["Toppings", "Pearls (+$0.30) · Jelly (+$0.30) · Cheese foam (+$0.50)", "Optional, no limit"],
            ],
          },
          {
            type: "steps",
            items: [
              "Choose **New Modifier Group** and name it, such as Sugar level.",
              "Turn on **Required** if every drink needs an answer, and set how many options can be chosen.",
              "Add the options. Give an option a price only if it costs extra, and mark the usual choice as the **default**.",
              "Open each drink in **Inventory › Items** and add the groups that apply to it under **Modifier groups**, in the order the cashier should ask.",
            ],
          },
          { type: "image", id: "cafe-modifier-group", alt: "Sugar level modifier group", capture: "Modifier Groups, editing Sugar level with its options and the Required switch." },
          { type: "tip", text: "Put the options in the order your staff say them out loud. The POS shows them in that order." },
        ],
      },
      {
        id: "stickers",
        title: "5. Set up the cup sticker printer",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "POS › your name (top right) › Cup Sticker Printer" },
          { type: "p", text: "Choose the small label printer at the bar and print a test sticker. After every payment, one sticker prints per cup, with the drink, its size and options, and the queue number." },
          { type: "image", id: "cafe-cup-sticker", alt: "A printed cup sticker", capture: "Photo of a printed cup sticker on a cup: drink, size, sugar and ice options, queue number." },
        ],
      },
      {
        id: "taking-orders",
        title: "6. Take an order",
        edition: "desktop",
        blocks: [
          {
            type: "steps",
            items: [
              "Tap the drink on the POS. Choose its size, then answer the modifier questions.",
              "Add the rest of the order and choose **Pay**.",
              "The customer pays by cash or scans the KHQR code. Turn on **Customer display** (your name › Customer display) to show the order and QR code on a second screen facing the customer.",
              "Give the customer their queue number. The stickers print for the bar.",
            ],
          },
          { type: "plan", text: "On Free and Starter, the POS does not ask for sizes or options, and prints no stickers or queue number. KHQR needs **Starter**." },
          { type: "image", id: "cafe-pos-modifiers", alt: "Choosing drink options on the POS", capture: "Sales › POS with the modifier window open for an Iced Latte." },
        ],
      },
      {
        id: "limits",
        title: "What to know",
        edition: "desktop",
        blocks: [
          {
            type: "list",
            items: [
              "The desktop app does not yet take ingredients such as coffee beans or milk out of stock for each cup. Record supply purchases in **Purchasing › Orders**, or as costs in **Finance › Expenses & Money Out**.",
              "A modifier group's price is in one currency. Use it on drinks priced in the same currency.",
            ],
          },
          { type: "plan", text: "Purchasing needs **Standard**. Expenses need **Starter**." },
        ],
      },
    ],
  },
  km: {
    title: "ការរៀបចំសម្រាប់ហាងកាហ្វេ និងភេសជ្ជៈ",
    summary: "រៀបចំទំហំភេសជ្ជៈ ជម្រើសស្ករ និងទឹកកក លេខរង់ចាំ និងស្ទីគ័រកែវ ដើម្បីឱ្យការកុម្ម៉ង់លឿន ហើយបារីស្តាធ្វើភេសជ្ជៈបានត្រឹមត្រូវ។",
    description:
      "របៀបរៀបចំ MarketChain សម្រាប់ហាងកាហ្វេ៖ ទំហំភេសជ្ជៈ ក្រុមជម្រើសស្ករ ទឹកកក និងកាហ្វេបន្ថែម លេខរង់ចាំ ការព្រីនស្ទីគ័រកែវ និងការទូទាត់ KHQR។",
    audience: "ហាងកាហ្វេ ហាងតែ និងទឹកផ្លែឈើ តែគុជ ហាងនំដែលលក់ភេសជ្ជៈ",
    sections: [
      {
        id: "before",
        title: "មុនពេលចាប់ផ្តើម",
        blocks: [
          { type: "p", text: "សូមបញ្ចប់របៀបប្រើ **ចាប់ផ្តើមប្រើ** ជាមុនសិន៖ ព័ត៌មានហាង អត្រាប្តូរប្រាក់ ម៉ាស៊ីនព្រីន និងបុគ្គលិក។ របៀបប្រើនេះនិយាយតែពីអ្វីដែលខុសគ្នាសម្រាប់ហាងកាហ្វេប៉ុណ្ណោះ។" },
          { type: "p", text: "នៅពេលអ្នកជ្រើសរើស **Café** ជាប្រភេទអាជីវកម្ម MarketChain បានបើកមុខងារបីសម្រាប់ហាងកាហ្វេរួចហើយ៖ **Modifiers**, **Cup stickers** និង **Queue number**។" },
          { type: "plan", text: "ជម្រើសភេសជ្ជៈ ស្ទីកគ័រកែវ លេខរង់ចាំ និងទំហំភេសជ្ជៈ ត្រូវការ **Standard**។ លើ Free និង Starter អ្នកនៅតែអាចលក់ភេសជ្ជៈពី POS បាន។" },
        ],
      },
      {
        id: "features",
        title: "១. ពិនិត្យមុខងារហាងកាហ្វេ",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Store Features" },
          {
            type: "list",
            items: [
              "**Modifiers (ជម្រើសភេសជ្ជៈ)៖** កម្រិតស្ករ ទឹកកក កាហ្វេបន្ថែម និងគ្រឿងបន្ថែម (topping)។",
              "**Cup stickers (ស្ទីគ័រកែវ)៖** ស្ទីគ័រមួយសន្លឹកក្នុងមួយកែវ ព្រីនក្រោយពេលទូទាត់ ដើម្បីឱ្យបារីស្តាអាន។",
              "**Queue number (លេខរង់ចាំ)៖** លេខខ្លី (#001, #002 …) លើការលក់នីមួយៗ សម្រាប់ហៅអតិថិជន។ វាចាប់ផ្តើមពីលេខ ១ វិញរៀងរាល់ថ្ងៃ។",
            ],
          },
          { type: "image", id: "cafe-store-features", alt: "មុខងារហាងកាហ្វេដែលបានបើកក្នុង Store Features", capture: "System Setting › Store Features with Modifiers, Cup stickers and Queue number turned on." },
        ],
      },
      {
        id: "menu-lists",
        title: "២. រៀបចំឯកតា ប្រភេទទំនិញ និងទំហំ",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          {
            type: "list",
            items: [
              "**ឯកតា៖** កែវ សម្រាប់ភេសជ្ជៈ ដុំ សម្រាប់នំ និងដប សម្រាប់ភេសជ្ជៈដប។",
              "**ប្រភេទទំនិញ៖** ផ្ទាំងដែលអ្នកគិតលុយចុចនៅលើ POS ដូចជា កាហ្វេ តែ ទឹកក្រឡុក នំ និងភេសជ្ជៈដប។ សូមរក្សាត្រឹម ៥–៨ ដើម្បីឱ្យសមនៅលើអេក្រង់តែមួយ។",
              "**Item Option៖** ជម្រើស **Size** ដែលមាន Small, Medium និង Large ប្រសិនបើភេសជ្ជៈរបស់អ្នកមានទំហំផ្សេងៗ។",
            ],
          },
        ],
      },
      {
        id: "drinks",
        title: "៣. បញ្ចូលភេសជ្ជៈ",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "បញ្ចូលឈ្មោះភេសជ្ជៈ ដូចជា Iced Latte និងឈ្មោះជាភាសាខ្មែរ។",
              "ជ្រើសរើសប្រភេទ កាហ្វេ និងឯកតា កែវ។",
              "ប្រសិនបើមានទំហំផ្សេងៗ សូមកំណត់ **Item Option** ជា Variant ហើយបន្ថែមជម្រើស **Size** ដែលមាន Small, Medium និង Large។ ទំហំនីមួយៗមានតម្លៃផ្ទាល់ខ្លួន។",
              "ភេសជ្ជៈត្រូវបានធ្វើតាមការកុម្ម៉ង់ ដូច្នេះសូមបិទ **Track Inventory for this Item**។ ទុកវាឱ្យបើកសម្រាប់ភេសជ្ជៈដប និងនំដែលអ្នករាប់។",
              "រក្សាទុក រួចបញ្ចូលភេសជ្ជៈបន្ទាប់។",
            ],
          },
          {
            type: "table",
            head: ["ទំនិញ", "ប្រភេទ", "ទំហំ និងតម្លៃ", "តាមដានស្តុក?"],
            rows: [
              ["Iced Latte", "កាហ្វេ", "S $2.00 · M $2.50 · L $3.00", "ទេ"],
              ["Matcha Latte", "តែ", "M $2.75 · L $3.25", "ទេ"],
              ["Butter Croissant", "នំ", "តម្លៃតែមួយ $1.50", "បាទ/ចាស"],
              ["ទឹកបរិសុទ្ធ", "ភេសជ្ជៈដប", "តម្លៃតែមួយ $0.50", "បាទ/ចាស"],
            ],
          },
          { type: "plan", text: "ទំហំត្រូវការ **Standard**។ លើ Free និង Starter សូមបញ្ចូលទំហំនីមួយៗជាទំនិញដាច់ដោយឡែក ដូចជា Iced Latte M។ ការតាមដានស្តុកត្រូវការ **Starter**។" },
          { type: "image", id: "cafe-drink-variants", alt: "ភេសជ្ជៈដែលមានទំហំផ្សេងៗ", capture: "Inventory › Items, editing Iced Latte with Small, Medium and Large variants and their prices." },
        ],
      },
      {
        id: "modifiers",
        title: "៤. បង្កើតក្រុមជម្រើស (Modifier Groups)",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management › Modifier Groups" },
          { type: "p", text: "ក្រុមជម្រើសគឺជាសំណួរដែលអ្នកគិតលុយសួរសម្រាប់ភេសជ្ជៈនីមួយៗ។ បង្កើតក្រុមនីមួយៗតែម្តង ហើយប្រើវាលើភេសជ្ជៈជាច្រើន។" },
          {
            type: "table",
            head: ["ក្រុម", "ជម្រើស", "លក្ខខណ្ឌ"],
            rows: [
              ["កម្រិតស្ករ", "0% · 25% · 50% · 75% · 100% (លំនាំដើម)", "ចាំបាច់ ជ្រើសមួយ"],
              ["កម្រិតទឹកកក", "គ្មានទឹកកក · ទឹកកកតិច · ធម្មតា (លំនាំដើម)", "ចាំបាច់ ជ្រើសមួយ"],
              ["កាហ្វេបន្ថែម", "+1 shot (+$0.50)", "ស្រេចចិត្ត"],
              ["គ្រឿងបន្ថែម", "គុជ (+$0.30) · ចាហួយ (+$0.30) · Cheese foam (+$0.50)", "ស្រេចចិត្ត គ្មានកំណត់"],
            ],
          },
          {
            type: "steps",
            items: [
              "ចុច **New Modifier Group** ហើយដាក់ឈ្មោះ ដូចជា កម្រិតស្ករ។",
              "បើក **Required** ប្រសិនបើភេសជ្ជៈគ្រប់មុខត្រូវការចម្លើយ ហើយកំណត់ចំនួនជម្រើសដែលអាចជ្រើសបាន។",
              "បន្ថែមជម្រើស។ ដាក់តម្លៃលើជម្រើសតែពេលវាគិតលុយបន្ថែម ហើយសម្គាល់ជម្រើសដែលប្រើញឹកញាប់ជា **default**។",
              "បើកភេសជ្ជៈនីមួយៗក្នុង **Inventory › Items** ហើយបន្ថែមក្រុមដែលពាក់ព័ន្ធនៅក្នុង **Modifier groups** តាមលំដាប់ដែលអ្នកគិតលុយគួរសួរ។",
            ],
          },
          { type: "image", id: "cafe-modifier-group", alt: "ក្រុមជម្រើស កម្រិតស្ករ", capture: "Modifier Groups, editing Sugar level with its options and the Required switch." },
          { type: "tip", text: "រៀបលំដាប់ជម្រើសតាមរបៀបដែលបុគ្គលិកនិយាយ។ POS នឹងបង្ហាញវាតាមលំដាប់នោះ។" },
        ],
      },
      {
        id: "stickers",
        title: "៥. រៀបចំម៉ាស៊ីនព្រីនស្ទីគ័រកែវ",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "POS › ឈ្មោះរបស់អ្នក (ខាងស្តាំលើ) › Cup Sticker Printer" },
          { type: "p", text: "ជ្រើសរើសម៉ាស៊ីនព្រីនស្លាកតូចនៅកន្លែងធ្វើភេសជ្ជៈ ហើយព្រីនស្ទីគ័រសាកល្បង។ ក្រោយការទូទាត់នីមួយៗ ស្ទីគ័រមួយសន្លឹកនឹងព្រីនសម្រាប់មួយកែវ ដោយមានឈ្មោះភេសជ្ជៈ ទំហំ ជម្រើស និងលេខរង់ចាំ។" },
          { type: "image", id: "cafe-cup-sticker", alt: "ស្ទីគ័រកែវដែលបានព្រីន", capture: "Photo of a printed cup sticker on a cup: drink, size, sugar and ice options, queue number." },
        ],
      },
      {
        id: "taking-orders",
        title: "៦. ទទួលការកុម្ម៉ង់",
        edition: "desktop",
        blocks: [
          {
            type: "steps",
            items: [
              "ចុចលើភេសជ្ជៈនៅលើ POS។ ជ្រើសទំហំ រួចឆ្លើយសំណួរជម្រើស។",
              "បន្ថែមការកុម្ម៉ង់ផ្សេងទៀត ហើយចុច **Pay**។",
              "អតិថិជនបង់ជាសាច់ប្រាក់ ឬស្កេន KHQR។ បើក **Customer display** (ឈ្មោះរបស់អ្នក › Customer display) ដើម្បីបង្ហាញការកុម្ម៉ង់ និង QR កូដនៅលើអេក្រង់ទីពីរដែលបែរទៅរកអតិថិជន។",
              "ប្រាប់លេខរង់ចាំដល់អតិថិជន។ ស្ទីគ័រនឹងព្រីនសម្រាប់បារីស្តា។",
            ],
          },
          { type: "plan", text: "លើ Free និង Starter POS មិនសួរទំហំ ឬជម្រើសទេ ហើយមិនព្រីនស្ទីកគ័រ ឬលេខរង់ចាំទេ។ KHQR ត្រូវការ **Starter**។" },
          { type: "image", id: "cafe-pos-modifiers", alt: "ការជ្រើសជម្រើសភេសជ្ជៈនៅលើ POS", capture: "Sales › POS with the modifier window open for an Iced Latte." },
        ],
      },
      {
        id: "limits",
        title: "អ្វីដែលគួរដឹង",
        edition: "desktop",
        blocks: [
          {
            type: "list",
            items: [
              "កម្មវិធីកុំព្យូទ័រមិនទាន់កាត់គ្រឿងផ្សំ ដូចជាគ្រាប់កាហ្វេ ឬទឹកដោះគោ ចេញពីស្តុកតាមកែវនីមួយៗនៅឡើយទេ។ កត់ត្រាការទិញសម្ភារៈក្នុង **Purchasing › Orders** ឬជាចំណាយក្នុង **Finance › Expenses & Money Out**។",
              "តម្លៃរបស់ក្រុមជម្រើសគឺជារូបិយប័ណ្ណតែមួយ។ សូមប្រើវាលើភេសជ្ជៈដែលមានតម្លៃជារូបិយប័ណ្ណដូចគ្នា។",
            ],
          },
          { type: "plan", text: "Purchasing ត្រូវការ **Standard**។ ចំណាយ (Expenses) ត្រូវការ **Starter**។" },
        ],
      },
    ],
  },
};

export default cafe;
