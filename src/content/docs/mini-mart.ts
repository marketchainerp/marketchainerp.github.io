import type { DocGuide } from "./types";

const miniMart: DocGuide = {
  slug: "mini-mart",
  icon: "shopping-basket",
  minutes: 15,
  en: {
    title: "Mini-mart & grocery setup",
    summary: "Scan barcodes for fast checkout, buy from your suppliers with purchase orders, and know what to reorder before it runs out.",
    description:
      "How to set up MarketChain for a mini-mart or grocery: barcode items, fast POS checkout, KHQR, suppliers and purchase orders, reorder points, damaged stock and daily expenses.",
    audience: "Mini-marts, grocery and convenience stores, pet shops, toy and baby stores, cosmetics shops",
    sections: [
      {
        id: "before",
        title: "Before you start",
        blocks: [
          { type: "p", text: "Finish the **Getting started** guide first. A mini-mart sells many items fast, so this guide is about barcodes, suppliers and keeping shelves full." },
          { type: "p", text: "You need a **barcode scanner** at the counter. Most USB scanners work without any setup: they type the barcode like a keyboard." },
        ],
      },
      {
        id: "lists",
        title: "1. Prepare categories and units",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          {
            type: "list",
            items: [
              "**Categories:** Drinks, Snacks, Instant Food, Household, Personal Care, Rice & Oil. Keep them few, so the POS screen stays easy.",
              "**Units:** Piece, Bottle, Can, Pack, Box, Kg.",
              "**Brands:** helpful for drinks, snacks and personal care.",
            ],
          },
          { type: "plan", text: "Free has up to 3 units. **Starter** has no limit." },
        ],
      },
      {
        id: "items",
        title: "2. Add items by scanning",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "Click the **Barcode** box and scan the product. The barcode is filled in for you.",
              "Enter the name as it appears on the pack, such as Coca-Cola 330ml can, and its category and unit.",
              "Enter the cost and price.",
              "Enter the **Reorder Level**: the quantity at which you want to buy more, such as 24 cans.",
              "Save, then scan the next product.",
            ],
          },
          {
            type: "table",
            head: ["Item", "Unit", "Cost", "Price", "Reorder Level"],
            rows: [
              ["Coca-Cola 330ml can", "Can", "$0.38", "$0.60", "24"],
              ["Mama noodles pork", "Pack", "$0.22", "$0.35", "30"],
              ["Rice 5kg", "Bag", "$4.20", "$5.50", "5"],
            ],
          },
          { type: "plan", text: "The Reorder Level and stock need **Starter**. Free does not count stock." },
          { type: "image", id: "minimart-item-barcode", alt: "New item with a scanned barcode", capture: "Inventory › Items › New Item with the barcode filled in by a scanner and a Reorder Level." },
          { type: "tip", text: "Items without a barcode, such as fruit or loose eggs, can be sold by tapping them on the POS. Give them a clear name and a picture." },
        ],
      },
      {
        id: "suppliers",
        title: "3. Add suppliers and buy with purchase orders",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Purchasing › Vendors, then Purchasing › Orders" },
          {
            type: "steps",
            items: [
              "Add each supplier you buy from in **Vendors**, with their phone number.",
              "Create a **purchase order** for the supplier with the items and quantities you are buying.",
              "When the goods arrive, check them against the order and **receive** it. The stock goes up automatically, at the cost on the order.",
            ],
          },
          { type: "image", id: "minimart-purchase-order", alt: "Purchase order for a supplier", capture: "Purchasing › Orders, a purchase order with several items, ready to receive." },
          { type: "tip", text: "Receiving through purchase orders keeps your cost up to date, so your profit in the reports is correct." },
        ],
      },
      {
        id: "checkout",
        title: "4. Fast checkout",
        blocks: [
          {
            type: "steps",
            items: [
              "On **Sales › POS**, scan each item. Scanning the same item again adds one more.",
              "Choose **Pay**. Take cash in USD or riel; the POS works out the change in both.",
              "For KHQR, the POS shows a QR code. Turn on **Customer display** (your name › Customer display) to show it on a second screen facing the customer.",
            ],
          },
          { type: "plan", text: "KHQR needs **Starter**. Free takes cash." },
          { type: "image", id: "minimart-pos", alt: "POS with scanned items", capture: "Sales › POS with several scanned grocery items in the cart." },
        ],
      },
      {
        id: "stock",
        title: "5. Keep your shelves right",
        plan: "STARTER",
        blocks: [
          {
            type: "list",
            items: [
              "**Report › Item Report:** see which items are low or out of stock, using your reorder levels, and what to buy next.",
              "**Inventory › Stock Movement › Stock Out:** record damaged or expired goods, so your stock matches the shelf.",
              "Count your best sellers every week and correct differences with Stock In or Stock Out.",
              "**System Setting › Notifications:** get a Telegram message when an item drops to its reorder level or runs out.",
            ],
          },
          { type: "image", id: "minimart-low-stock", alt: "Item Report with low stock items", capture: "Report › Item Report with the Low Stock count and low-stock items listed." },
        ],
      },
      {
        id: "expenses",
        title: "6. Record your shop costs",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "Finance › Expenses & Money Out" },
          { type: "p", text: "Record rent, electricity, water, internet and staff costs, in USD or riel. Add monthly bills as recurring bills, and pay each one when it is due. Your reports then show what you really earn." },
        ],
      },
    ],
  },
  km: {
    title: "ការរៀបចំសម្រាប់មីនីម៉ាត និងហាងលក់គ្រឿងទេស",
    summary: "ស្កេនបាកូដសម្រាប់ការគិតលុយលឿន ទិញពីអ្នកផ្គត់ផ្គង់ដោយប្រើ purchase order ហើយដឹងថាត្រូវបញ្ជាទិញអ្វីមុនពេលវាអស់។",
    description:
      "របៀបរៀបចំ MarketChain សម្រាប់មីនីម៉ាត ឬហាងគ្រឿងទេស៖ ទំនិញមានបាកូដ ការគិតលុយលឿននៅ POS KHQR អ្នកផ្គត់ផ្គង់ និង purchase order កម្រិតបញ្ជាទិញឡើងវិញ ស្តុកខូច និងចំណាយប្រចាំថ្ងៃ។",
    audience: "មីនីម៉ាត ហាងគ្រឿងទេស ហាងលក់ទំនិញប្រើប្រាស់ ហាងសត្វចិញ្ចឹម ហាងប្រដាប់ក្មេងលេង និងទារក ហាងគ្រឿងសំអាង",
    sections: [
      {
        id: "before",
        title: "មុនពេលចាប់ផ្តើម",
        blocks: [
          { type: "p", text: "សូមបញ្ចប់របៀបប្រើ **ចាប់ផ្តើមប្រើ** ជាមុនសិន។ មីនីម៉ាតលក់ទំនិញច្រើនមុខយ៉ាងលឿន ដូច្នេះរបៀបប្រើនេះនិយាយពីបាកូដ អ្នកផ្គត់ផ្គង់ និងការរក្សាធ្នើឱ្យពេញ។" },
          { type: "p", text: "អ្នកត្រូវការ**ម៉ាស៊ីនស្កេនបាកូដ**មួយនៅតុគិតលុយ។ ម៉ាស៊ីនស្កេន USB ភាគច្រើនដំណើរការដោយមិនចាំបាច់រៀបចំ៖ វាវាយបាកូដដូចក្តារចុច។" },
        ],
      },
      {
        id: "lists",
        title: "១. រៀបចំប្រភេទទំនិញ និងឯកតា",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          {
            type: "list",
            items: [
              "**ប្រភេទទំនិញ៖** ភេសជ្ជៈ នំចំណីអាហារ មីកញ្ចប់ ទំនិញប្រើប្រាស់ក្នុងផ្ទះ ផលិតផលថែរក្សាខ្លួន អង្ករ និងប្រេង។ រក្សាវាឱ្យតិច ដើម្បីឱ្យអេក្រង់ POS ងាយស្រួលប្រើ។",
              "**ឯកតា៖** ដុំ ដប កំប៉ុង កញ្ចប់ ប្រអប់ គីឡូ។",
              "**ម៉ាក៖** មានប្រយោជន៍សម្រាប់ភេសជ្ជៈ នំចំណីអាហារ និងផលិតផលថែរក្សាខ្លួន។",
            ],
          },
          { type: "plan", text: "Free មានឯកតារហូតដល់ 3។ **Starter** មិនកំណត់ចំនួន។" },
        ],
      },
      {
        id: "items",
        title: "២. បញ្ចូលទំនិញដោយស្កេន",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "ចុចលើប្រអប់ **Barcode** ហើយស្កេនផលិតផល។ បាកូដនឹងត្រូវបានបំពេញឱ្យអ្នក។",
              "បញ្ចូលឈ្មោះដូចនៅលើកញ្ចប់ ដូចជា Coca-Cola 330ml កំប៉ុង ព្រមទាំងប្រភេទ និងឯកតា។",
              "បញ្ចូលថ្លៃដើម និងតម្លៃលក់។",
              "បញ្ចូល **Reorder Level**៖ បរិមាណដែលអ្នកចង់ទិញបន្ថែម ដូចជា ២៤ កំប៉ុង។",
              "រក្សាទុក រួចស្កេនផលិតផលបន្ទាប់។",
            ],
          },
          {
            type: "table",
            head: ["ទំនិញ", "ឯកតា", "ថ្លៃដើម", "តម្លៃលក់", "Reorder Level"],
            rows: [
              ["Coca-Cola 330ml កំប៉ុង", "កំប៉ុង", "$0.38", "$0.60", "24"],
              ["មីម៉ាម៉ា រសជាតិសាច់ជ្រូក", "កញ្ចប់", "$0.22", "$0.35", "30"],
              ["អង្ករ 5kg", "បាវ", "$4.20", "$5.50", "5"],
            ],
          },
          { type: "plan", text: "Reorder Level និងស្តុក ត្រូវការ **Starter**។ Free មិនរាប់ស្តុកទេ។" },
          { type: "image", id: "minimart-item-barcode", alt: "ទំនិញថ្មីជាមួយបាកូដដែលបានស្កេន", capture: "Inventory › Items › New Item with the barcode filled in by a scanner and a Reorder Level." },
          { type: "tip", text: "ទំនិញដែលគ្មានបាកូដ ដូចជាផ្លែឈើ ឬពងមាន់រាយ អាចលក់ដោយចុចលើវានៅ POS។ សូមដាក់ឈ្មោះច្បាស់ និងរូបភាព។" },
        ],
      },
      {
        id: "suppliers",
        title: "៣. បន្ថែមអ្នកផ្គត់ផ្គង់ ហើយទិញដោយ purchase order",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Purchasing › Vendors បន្ទាប់មក Purchasing › Orders" },
          {
            type: "steps",
            items: [
              "បន្ថែមអ្នកផ្គត់ផ្គង់នីមួយៗដែលអ្នកទិញពី នៅក្នុង **Vendors** ជាមួយលេខទូរស័ព្ទរបស់ពួកគេ។",
              "បង្កើត **purchase order** សម្រាប់អ្នកផ្គត់ផ្គង់ ជាមួយទំនិញ និងបរិមាណដែលអ្នកទិញ។",
              "ពេលទំនិញមកដល់ ពិនិត្យវាធៀបនឹងការបញ្ជាទិញ ហើយ **receive** វា។ ស្តុកនឹងកើនឡើងដោយស្វ័យប្រវត្តិ តាមថ្លៃដើមក្នុងការបញ្ជាទិញ។",
            ],
          },
          { type: "image", id: "minimart-purchase-order", alt: "Purchase order សម្រាប់អ្នកផ្គត់ផ្គង់", capture: "Purchasing › Orders, a purchase order with several items, ready to receive." },
          { type: "tip", text: "ការទទួលទំនិញតាម purchase order រក្សាថ្លៃដើមរបស់អ្នកឱ្យទាន់សម័យ ដូច្នេះប្រាក់ចំណេញក្នុងរបាយការណ៍នៅត្រឹមត្រូវ។" },
        ],
      },
      {
        id: "checkout",
        title: "៤. ការគិតលុយលឿន",
        blocks: [
          {
            type: "steps",
            items: [
              "នៅលើ **Sales › POS** ស្កេនទំនិញនីមួយៗ។ ការស្កេនទំនិញដដែលម្តងទៀតនឹងបន្ថែមមួយទៀត។",
              "ចុច **Pay**។ ទទួលសាច់ប្រាក់ជាដុល្លារ ឬរៀល។ POS គណនាប្រាក់អាប់ជាទាំងពីររូបិយប័ណ្ណ។",
              "សម្រាប់ KHQR POS នឹងបង្ហាញ QR កូដ។ បើក **Customer display** (ឈ្មោះរបស់អ្នក › Customer display) ដើម្បីបង្ហាញវានៅលើអេក្រង់ទីពីរដែលបែរទៅរកអតិថិជន។",
            ],
          },
          { type: "plan", text: "KHQR ត្រូវការ **Starter**។ Free ទទួលតែសាច់ប្រាក់។" },
          { type: "image", id: "minimart-pos", alt: "POS ជាមួយទំនិញដែលបានស្កេន", capture: "Sales › POS with several scanned grocery items in the cart." },
        ],
      },
      {
        id: "stock",
        title: "៥. រក្សាធ្នើឱ្យត្រឹមត្រូវ",
        plan: "STARTER",
        blocks: [
          {
            type: "list",
            items: [
              "**Report › Item Report៖** មើលទំនិញដែលស្តុកទាប ឬអស់ពីស្តុក ដោយប្រើ Reorder Level របស់អ្នក និងអ្វីដែលត្រូវទិញបន្ទាប់។",
              "**Inventory › Stock Movement › Stock Out៖** កត់ត្រាទំនិញខូច ឬផុតកំណត់ ដើម្បីឱ្យស្តុកត្រូវនឹងធ្នើ។",
              "រាប់ទំនិញលក់ដាច់របស់អ្នករៀងរាល់សប្តាហ៍ ហើយកែភាពខុសគ្នាដោយ Stock In ឬ Stock Out។",
              "**System Setting › Notifications៖** ទទួលសារ Telegram នៅពេលទំនិញធ្លាក់ដល់ Reorder Level ឬអស់ពីស្តុក។",
            ],
          },
          { type: "image", id: "minimart-low-stock", alt: "Item Report ជាមួយទំនិញស្តុកទាប", capture: "Report › Item Report with the Low Stock count and low-stock items listed." },
        ],
      },
      {
        id: "expenses",
        title: "៦. កត់ត្រាចំណាយហាង",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "Finance › Expenses & Money Out" },
          { type: "p", text: "កត់ត្រាថ្លៃជួល ភ្លើង ទឹក អ៊ីនធឺណិត និងប្រាក់ខែបុគ្គលិក ជាដុល្លារ ឬរៀល។ បន្ថែមវិក្កយបត្រប្រចាំខែជា recurring bills ហើយបង់វានីមួយៗនៅពេលដល់កំណត់។ បន្ទាប់មករបាយការណ៍របស់អ្នកនឹងបង្ហាញប្រាក់ចំណូលពិតប្រាកដ។" },
        ],
      },
    ],
  },
};

export default miniMart;
