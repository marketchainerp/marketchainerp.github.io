import type { DocGuide } from "./types";

const fashion: DocGuide = {
  slug: "fashion",
  icon: "shirt",
  minutes: 15,
  en: {
    title: "Clothes, shoes & fashion setup",
    summary: "Set up sizes and colours as variants, give each one a barcode, print labels, and see which sizes sell.",
    description:
      "How to set up MarketChain for a clothes, shoe or sports shop: size and colour variants, barcodes and SKUs, printing price labels, opening stock per size and reports.",
    audience: "Clothes shops, shoe stores, sports stores, bag and accessory shops",
    sections: [
      {
        id: "before",
        title: "Before you start",
        blocks: [
          { type: "p", text: "Finish the **Getting started** guide first. This guide covers what is different for a fashion shop: one item, many sizes and colours." },
          { type: "plan", text: "Sizes and colours as variants need **Standard**. On Free and Starter, add each size and colour as its own item." },
        ],
      },
      {
        id: "lists",
        title: "1. Plan your categories and sizes",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          {
            type: "list",
            items: [
              "**Categories:** how customers look for things, such as T-Shirts, Jeans, Dresses, Shoes and Accessories.",
              "**Brands:** add them if customers ask for a brand by name.",
              "**Units:** Piece for most items, Pair for shoes and socks.",
              "**Item Option:** your size and colour lists, such as S / M / L / XL, 38–44, or White / Black / Navy.",
            ],
          },
          { type: "tip", text: "Use the same size names everywhere (M, not Medium on one item and M on another). Reports group sizes by name." },
        ],
      },
      {
        id: "variants",
        title: "2. Add an item with sizes and colours",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "Enter the item name once, such as Cotton T-Shirt, with its category and brand.",
              "Set **Item Option** to Variant.",
              "Add an option named **Size** with its values (S, M, L, XL), and another named **Color** if needed.",
              "MarketChain lists every combination, such as White / M. Give each one its **barcode**, **SKU** and **retail price**.",
              "Save the item.",
            ],
          },
          {
            type: "table",
            head: ["Variant", "SKU", "Barcode", "Price"],
            rows: [
              ["White / S", "TSH-WHT-S", "Scan the tag", "$8.00"],
              ["White / M", "TSH-WHT-M", "Scan the tag", "$8.00"],
              ["Black / XL", "TSH-BLK-XL", "Scan the tag", "$9.00"],
            ],
          },
          { type: "image", id: "fashion-variants", alt: "Item with size and colour variants", capture: "Inventory › Items, editing a T-shirt with Size and Color options and the variant table (barcode, SKU, price)." },
          { type: "tip", text: "Build SKUs from item, colour and size, such as TSH-WHT-M. Staff can read them on the shelf without a scanner." },
        ],
      },
      {
        id: "opening-stock",
        title: "3. Count stock per size",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "Inventory › Stock Movement › Stock In" },
          { type: "p", text: "Add each variant as its own line, such as Cotton T-Shirt White / M × 12, then choose **Submit All Items**. Scanning the barcodes is the fastest way." },
          { type: "image", id: "fashion-stock-in", alt: "Stock In with one line per size", capture: "Inventory › Stock Movement › Stock In with several sizes of the same item." },
        ],
      },
      {
        id: "labels",
        title: "4. Print price labels",
        edition: "desktop",
        blocks: [
          { type: "p", text: "In **Inventory › Items**, open the item's action menu and choose **Print Label**. Pick the variant, the label size that matches the paper in your label printer, and how many to print, then choose **Print labels**." },
          {
            type: "list",
            items: [
              "Each label shows the barcode, so the POS can scan it at checkout.",
              "For a sale, add a discount on the label for this print only. The item's price does not change.",
              "Turn on **silent printing** to print straight to the label printer.",
            ],
          },
          { type: "image", id: "fashion-print-labels", alt: "Print Item Label window", capture: "The Print Item Label window with label size, variant and quantity chosen, and a label preview." },
        ],
      },
      {
        id: "selling",
        title: "5. Sell at the counter",
        blocks: [
          { type: "p", text: "On **Sales › POS**, scan the label. The exact size and colour is added to the sale. Without a scanner, tap the item and choose the size and colour." },
          { type: "image", id: "fashion-pos", alt: "POS with a size and colour chosen", capture: "Sales › POS with a T-shirt variant (White / M) in the cart." },
        ],
      },
      {
        id: "reports",
        title: "6. See what sells",
        blocks: [
          {
            type: "list",
            items: [
              "**Report › Item Report:** best and slowest sellers, so you know which sizes and colours to buy again.",
              "**Report › Stock Report:** what is left of each size, so you reorder before a popular size runs out.",
              "Set a **Reorder Level** on popular items; the Item Report then shows them as low stock early.",
            ],
          },
          { type: "plan", text: "The Stock Report and Reorder Level need **Starter**." },
        ],
      },
      {
        id: "limits",
        title: "What to know",
        edition: "desktop",
        blocks: [
          { type: "p", text: "The desktop app does not yet process returns or exchanges on a completed sale. Decide your exchange policy, and record returned goods with a **Stock In** so your stock stays correct." },
          { type: "plan", text: "Stock In needs **Starter**." },
        ],
      },
    ],
  },
  km: {
    title: "ការរៀបចំសម្រាប់ហាងសម្លៀកបំពាក់ ស្បែកជើង និងម៉ូដ",
    summary: "រៀបចំទំហំ និងពណ៌ជា variants ផ្តល់បាកូដឱ្យមួយៗ ព្រីនស្លាកតម្លៃ ហើយមើលថាទំហំណាលក់ដាច់។",
    description:
      "របៀបរៀបចំ MarketChain សម្រាប់ហាងសម្លៀកបំពាក់ ស្បែកជើង ឬកីឡា៖ variants ទំហំ និងពណ៌ បាកូដ និង SKU ការព្រីនស្លាកតម្លៃ ស្តុកដំបូងតាមទំហំ និងរបាយការណ៍។",
    audience: "ហាងសម្លៀកបំពាក់ ហាងស្បែកជើង ហាងកីឡា ហាងកាបូប និងគ្រឿងលម្អ",
    sections: [
      {
        id: "before",
        title: "មុនពេលចាប់ផ្តើម",
        blocks: [
          { type: "p", text: "សូមបញ្ចប់របៀបប្រើ **ចាប់ផ្តើមប្រើ** ជាមុនសិន។ របៀបប្រើនេះនិយាយពីអ្វីដែលខុសគ្នាសម្រាប់ហាងម៉ូដ៖ ទំនិញមួយ ប៉ុន្តែមានទំហំ និងពណ៌ច្រើន។" },
          { type: "plan", text: "ទំហំ និងពណ៌ជាជម្រើសទំនិញ ត្រូវការ **Standard**។ លើ Free និង Starter សូមបញ្ចូលទំហំ និងពណ៌នីមួយៗជាទំនិញដាច់ដោយឡែក។" },
        ],
      },
      {
        id: "lists",
        title: "១. រៀបចំប្រភេទទំនិញ និងទំហំ",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          {
            type: "list",
            items: [
              "**ប្រភេទទំនិញ៖** របៀបដែលអតិថិជនស្វែងរក ដូចជា អាវយឺត ខោខូវប៊យ រ៉ូប ស្បែកជើង និងគ្រឿងលម្អ។",
              "**ម៉ាក៖** បន្ថែមវា ប្រសិនបើអតិថិជនសួររកតាមឈ្មោះម៉ាក។",
              "**ឯកតា៖** ដុំ សម្រាប់ទំនិញភាគច្រើន គូ សម្រាប់ស្បែកជើង និងស្រោមជើង។",
              "**Item Option៖** បញ្ជីទំហំ និងពណ៌របស់អ្នក ដូចជា S / M / L / XL, 38–44 ឬ ស / ខ្មៅ / ខៀវចាស់។",
            ],
          },
          { type: "tip", text: "ប្រើឈ្មោះទំហំដូចគ្នានៅគ្រប់កន្លែង (M មិនមែន Medium លើទំនិញមួយ ហើយ M លើទំនិញមួយទៀតទេ)។ របាយការណ៍ដាក់ទំហំជាក្រុមតាមឈ្មោះ។" },
        ],
      },
      {
        id: "variants",
        title: "២. បញ្ចូលទំនិញដែលមានទំហំ និងពណ៌",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "បញ្ចូលឈ្មោះទំនិញតែម្តង ដូចជា អាវយឺតកប្បាស ជាមួយប្រភេទ និងម៉ាក។",
              "កំណត់ **Item Option** ជា Variant។",
              "បន្ថែមជម្រើសឈ្មោះ **Size** ជាមួយតម្លៃរបស់វា (S, M, L, XL) និងជម្រើសមួយទៀតឈ្មោះ **Color** ប្រសិនបើត្រូវការ។",
              "MarketChain បង្ហាញបន្សំទាំងអស់ ដូចជា White / M។ ផ្តល់**បាកូដ** **SKU** និង**តម្លៃលក់រាយ**ឱ្យបន្សំនីមួយៗ។",
              "រក្សាទុកទំនិញ។",
            ],
          },
          {
            type: "table",
            head: ["Variant", "SKU", "បាកូដ", "តម្លៃ"],
            rows: [
              ["White / S", "TSH-WHT-S", "ស្កេនស្លាក", "$8.00"],
              ["White / M", "TSH-WHT-M", "ស្កេនស្លាក", "$8.00"],
              ["Black / XL", "TSH-BLK-XL", "ស្កេនស្លាក", "$9.00"],
            ],
          },
          { type: "image", id: "fashion-variants", alt: "ទំនិញដែលមាន variants ទំហំ និងពណ៌", capture: "Inventory › Items, editing a T-shirt with Size and Color options and the variant table (barcode, SKU, price)." },
          { type: "tip", text: "បង្កើត SKU ពីទំនិញ ពណ៌ និងទំហំ ដូចជា TSH-WHT-M។ បុគ្គលិកអាចអានវានៅលើធ្នើដោយមិនចាំបាច់ស្កេន។" },
        ],
      },
      {
        id: "opening-stock",
        title: "៣. រាប់ស្តុកតាមទំហំ",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "Inventory › Stock Movement › Stock In" },
          { type: "p", text: "បន្ថែម variant នីមួយៗជាបន្ទាត់ដាច់ដោយឡែក ដូចជា អាវយឺតកប្បាស White / M × 12 រួចចុច **Submit All Items**។ ការស្កេនបាកូដគឺជាវិធីលឿនបំផុត។" },
          { type: "image", id: "fashion-stock-in", alt: "Stock In មួយបន្ទាត់ក្នុងមួយទំហំ", capture: "Inventory › Stock Movement › Stock In with several sizes of the same item." },
        ],
      },
      {
        id: "labels",
        title: "៤. ព្រីនស្លាកតម្លៃ",
        edition: "desktop",
        blocks: [
          { type: "p", text: "នៅក្នុង **Inventory › Items** បើកម៉ឺនុយសកម្មភាពរបស់ទំនិញ ហើយជ្រើស **Print Label**។ ជ្រើស variant ទំហំស្លាកដែលត្រូវនឹងក្រដាសក្នុងម៉ាស៊ីនព្រីនស្លាក និងចំនួនដែលត្រូវព្រីន រួចចុច **Print labels**។" },
          {
            type: "list",
            items: [
              "ស្លាកនីមួយៗបង្ហាញបាកូដ ដើម្បីឱ្យ POS អាចស្កេនវាពេលគិតលុយ។",
              "សម្រាប់ការបញ្ចុះតម្លៃ សូមបន្ថែមការបញ្ចុះតម្លៃលើស្លាកសម្រាប់ការព្រីនលើកនេះតែប៉ុណ្ណោះ។ តម្លៃទំនិញមិនផ្លាស់ប្តូរទេ។",
              "បើក **silent printing** ដើម្បីព្រីនផ្ទាល់ទៅម៉ាស៊ីនព្រីនស្លាក។",
            ],
          },
          { type: "image", id: "fashion-print-labels", alt: "ផ្ទាំង Print Item Label", capture: "The Print Item Label window with label size, variant and quantity chosen, and a label preview." },
        ],
      },
      {
        id: "selling",
        title: "៥. លក់នៅតុគិតលុយ",
        blocks: [
          { type: "p", text: "នៅលើ **Sales › POS** ស្កេនស្លាក។ ទំហំ និងពណ៌ត្រឹមត្រូវនឹងត្រូវបានបន្ថែមទៅក្នុងការលក់។ ប្រសិនបើគ្មានម៉ាស៊ីនស្កេន ចុចលើទំនិញ ហើយជ្រើសទំហំ និងពណ៌។" },
          { type: "image", id: "fashion-pos", alt: "POS ដែលបានជ្រើសទំហំ និងពណ៌", capture: "Sales › POS with a T-shirt variant (White / M) in the cart." },
        ],
      },
      {
        id: "reports",
        title: "៦. មើលអ្វីដែលលក់ដាច់",
        blocks: [
          {
            type: "list",
            items: [
              "**Report › Item Report៖** ទំនិញលក់ដាច់ និងលក់យឺតជាងគេ ដើម្បីដឹងថាទំហំ និងពណ៌ណាគួរទិញបន្ថែម។",
              "**Report › Stock Report៖** ស្តុកដែលនៅសល់នៃទំហំនីមួយៗ ដើម្បីបញ្ជាទិញមុនពេលទំហំពេញនិយមអស់។",
              "កំណត់ **Reorder Level** លើទំនិញពេញនិយម បន្ទាប់មក Item Report នឹងបង្ហាញវាជាស្តុកទាបតាំងពីដំបូង។",
            ],
          },
          { type: "plan", text: "Stock Report និង Reorder Level ត្រូវការ **Starter**។" },
        ],
      },
      {
        id: "limits",
        title: "អ្វីដែលគួរដឹង",
        edition: "desktop",
        blocks: [
          { type: "p", text: "កម្មវិធីកុំព្យូទ័រមិនទាន់ដំណើរការការប្តូរ ឬការប្រគល់ទំនិញវិញលើការលក់ដែលបានបញ្ចប់នៅឡើយទេ។ សូមកំណត់គោលការណ៍ប្តូរទំនិញរបស់អ្នក ហើយកត់ត្រាទំនិញដែលប្រគល់មកវិញដោយ **Stock In** ដើម្បីឱ្យស្តុករបស់អ្នកនៅត្រឹមត្រូវ។" },
          { type: "plan", text: "Stock In ត្រូវការ **Starter**។" },
        ],
      },
    ],
  },
};

export default fashion;
