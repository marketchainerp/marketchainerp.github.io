import type { DocGuide } from "./types";

const gettingStarted: DocGuide = {
  slug: "getting-started",
  icon: "rocket",
  start: true,
  minutes: 20,
  en: {
    title: "Getting started with MarketChain",
    summary: "The setup every business does first, in the order to do it, from installing the app to your first day of sales.",
    description:
      "Set up MarketChain POS & ERP step by step: store profile, exchange rate, store features, items, opening stock, KHQR payments, printers, staff and backups.",
    audience: "Every business",
    sections: [
      {
        id: "install",
        title: "1. Install and create your store",
        edition: "desktop",
        blocks: [
          { type: "p", text: "Download the desktop app, install it, and open it. The first time it opens, a short setup creates your store." },
          {
            type: "steps",
            items: [
              "Enter your **business name** and add your logo.",
              "Choose your **business type**. MarketChain turns on the features your type of business needs, such as drink options for a café or IMEI numbers for a phone shop.",
              "Choose how you set prices: **markup** (add a % on top of cost) or **margin** (the % of the price that is profit).",
              "Choose the currency your prices are shown in: **USD** or **KHR**.",
              "Create the **administrator account** you will sign in with. Keep the password somewhere safe.",
              "Choose **Start fresh** to enter your own products, or **Try with demo data** to practise with sample products first.",
            ],
          },
          { type: "image", id: "setup-business-type", alt: "Choosing a business type during first-run setup", capture: "First-run setup, on the Business type step, with the list open." },
          { type: "tip", text: "Not sure yet? Try with demo data first. It fills the store with sample items for your business type so you can explore safely." },
          { type: "plan", text: "Free has three demo stores: Clothes Shop, Mini-Mart and Phone Accessories. **Starter** has them all." },
        ],
      },
      {
        id: "store-profile",
        title: "2. Add your store details",
        blocks: [
          { type: "path", text: "System Setting › General" },
          { type: "p", text: "Add your store name, address, phone number and logo. They are printed at the top of every receipt, so check them carefully." },
          { type: "plan", text: "Free prints your shop name on receipts. Your logo prints from **Starter**." },
          { type: "image", id: "settings-general", alt: "Store details in System Setting, General tab", capture: "System Setting › General with the company information filled in." },
        ],
      },
      {
        id: "exchange-rate",
        title: "3. Set the exchange rate",
        edition: "desktop",
        blocks: [
          { type: "path", text: "POS › your name (top right) › Exchange Rate" },
          { type: "p", text: "Enter how many riel you give and take for one US dollar. The POS uses it to take payment and give change in both USD and KHR." },
          { type: "warning", text: "The POS cannot take payments until the exchange rate is set. Update it whenever your rate changes." },
          { type: "image", id: "pos-exchange-rate", alt: "Exchange rate window in the POS", capture: "POS, profile menu › Exchange Rate window with buy and sell rates." },
        ],
      },
      {
        id: "store-features",
        title: "4. Turn on the features you use",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Store Features" },
          { type: "p", text: "Each switch shows or hides a feature in the whole app. Your business type already turned on the usual ones. Turn off what you do not use, so screens stay simple for your staff." },
          { type: "plan", text: "A feature marked **Starter** or **Standard** works after you upgrade to that plan. Your switches are kept." },
          { type: "image", id: "settings-store-features", alt: "Store Features switches", capture: "System Setting › Store Features, showing the Items and Sales & POS switches." },
        ],
      },
      {
        id: "item-lists",
        title: "5. Create units, categories, brands and item types",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          { type: "p", text: "Prepare the lists your items choose from. Do this once before adding items, so every item is sorted the same way." },
          {
            type: "list",
            items: [
              "**Units of Measurement:** how you count, such as Piece, Cup, Bottle, Box or Kg.",
              "**Categories:** groups your staff tap on the POS screen, such as Coffee, Snacks or T-Shirts.",
              "**Brands:** optional, useful for phones, cosmetics and drinks.",
              "**Item Types:** optional labels for the kind of item, such as Physical product, Spare part or Consumable. They help you sort and filter items; they do not change how an item is stocked.",
              "**Item Option:** sizes and colours for items sold in variants, such as S / M / L.",
            ],
          },
          { type: "plan", text: "Free has up to 3 units. **Starter** has no limit. Sizes and colours as variants need **Standard**." },
          { type: "image", id: "settings-items-management", alt: "Items Management settings", capture: "System Setting › Modules › Items Management with the list of entries." },
        ],
      },
      {
        id: "items",
        title: "6. Add your items",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "Enter the item name, and the Khmer name if you want it on receipts.",
              "Choose its category and unit.",
              "Scan or type the **barcode**, or leave it empty to sell by tapping the item.",
              "Enter the **cost** and **selling price**.",
              "For things you do not keep in stock, such as labour or a delivery fee, set **Product or Service** to Service.",
              "Save, then add the next item.",
            ],
          },
          { type: "image", id: "item-form", alt: "New item form", capture: "Inventory › Items › New Item, with name, category, unit, barcode and price filled in." },
          { type: "tip", text: "Start with your 20 best-selling items so you can open the shop sooner. Add the rest during quiet hours." },
          { type: "plan", text: "Service items need **Standard**." },
        ],
      },
      {
        id: "opening-stock",
        title: "7. Enter your opening stock",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "Inventory › Stock Movement › Stock In" },
          { type: "p", text: "Count what is on your shelves and record it as one Stock In. Add each item with its quantity and cost, then choose **Submit All Items**." },
          { type: "warning", text: "A submitted stock movement cannot be edited. Check the quantities before you submit; fix mistakes with a new Stock In or Stock Out." },
          { type: "image", id: "stock-in", alt: "Stock In form with opening quantities", capture: "Inventory › Stock Movement › Stock In with several lines, before Submit All Items." },
        ],
      },
      {
        id: "prices",
        title: "8. Check your prices",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Inventory › Pricing Management" },
          { type: "p", text: "See every item's cost, selling price and profit in one list, and correct prices without opening each item." },
          { type: "image", id: "pricing-management", alt: "Pricing Management list", capture: "Inventory › Pricing Management with cost, price and margin columns." },
        ],
      },
      {
        id: "khqr",
        title: "9. Accept KHQR payments",
        edition: "desktop",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "System Setting › Bakong Integration" },
          { type: "p", text: "Add the bank account that receives your Bakong KHQR payments. The POS then shows a QR code customers scan with any Cambodian banking app." },
          { type: "plan", text: "Free takes cash. If you set up a bank before, it keeps working: the customer scans your bank's QR picture and types the amount." },
          { type: "image", id: "settings-bakong", alt: "Bakong Integration settings", capture: "System Setting › Bakong Integration with one receiving bank added." },
        ],
      },
      {
        id: "printers",
        title: "10. Connect your printers",
        edition: "desktop",
        blocks: [
          { type: "path", text: "POS › your name (top right) › Printer Setting" },
          {
            type: "list",
            items: [
              "**Printer Setting:** the 80 mm receipt printer at the counter.",
              "**A5 Printer Setting:** A5 receipts for sales made from Sales › New Sale.",
              "Choose the printer, print a test page, and turn on silent printing to print without a dialog.",
            ],
          },
          { type: "plan", text: "Opening the cash drawer and Sales › New Sale need **Starter**." },
          { type: "image", id: "pos-printer-setting", alt: "Receipt printer settings", capture: "POS, profile menu › Printer Setting with a printer chosen and the test print button." },
        ],
      },
      {
        id: "staff",
        title: "11. Add your staff",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "User Management" },
          { type: "p", text: "Give every cashier their own account, so each sale and shift shows who made it. Never share the administrator password." },
          { type: "plan", text: "Free and Starter work with one account." },
          { type: "image", id: "user-management", alt: "User Management list", capture: "User Management with an administrator and two cashier accounts." },
        ],
      },
      {
        id: "first-day",
        title: "12. Your first day",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Sales › POS** and open a shift with the cash in the drawer.",
              "Make one test sale and print the receipt. Check the store name, prices and change.",
              "Sell as normal through the day.",
              "At closing, count the drawer and close the shift. Compare it with **Report › Sales Report**.",
            ],
          },
          { type: "image", id: "pos-sale", alt: "POS screen with a sale in progress", capture: "Sales › POS with a few items in the cart and the Pay button visible." },
        ],
      },
      {
        id: "backup",
        title: "13. Protect your data",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Backup & Security" },
          { type: "p", text: "The desktop app keeps your data on this computer. Turn on backups, and add a cloud backup so you can restore your store if the computer breaks or is lost." },
          { type: "warning", text: "Write down the backup password and keep it somewhere safe. Without it, a cloud backup cannot be restored." },
          { type: "image", id: "settings-backup", alt: "Backup & Security settings", capture: "System Setting › Backup & Security with local and cloud backup turned on." },
        ],
      },
    ],
  },
  km: {
    title: "ចាប់ផ្តើមប្រើ MarketChain",
    summary: "ការរៀបចំដែលអាជីវកម្មគ្រប់ប្រភេទត្រូវធ្វើមុនគេ តាមលំដាប់លំដោយ ចាប់ពីការដំឡើងកម្មវិធី រហូតដល់ថ្ងៃលក់ដំបូង។",
    description:
      "រៀបចំ MarketChain POS & ERP មួយជំហានម្តងៗ៖ ព័ត៌មានហាង អត្រាប្តូរប្រាក់ មុខងារហាង ទំនិញ ស្តុកដំបូង ការទូទាត់ KHQR ម៉ាស៊ីនព្រីន បុគ្គលិក និងការបម្រុងទុកទិន្នន័យ។",
    audience: "អាជីវកម្មគ្រប់ប្រភេទ",
    sections: [
      {
        id: "install",
        title: "១. ដំឡើង និងបង្កើតហាងរបស់អ្នក",
        edition: "desktop",
        blocks: [
          { type: "p", text: "ទាញយកកម្មវិធីកុំព្យូទ័រ ដំឡើង ហើយបើកវា។ នៅពេលបើកលើកដំបូង ការរៀបចំខ្លីមួយនឹងបង្កើតហាងរបស់អ្នក។" },
          {
            type: "steps",
            items: [
              "បញ្ចូល**ឈ្មោះអាជីវកម្ម** និងបន្ថែមឡូហ្គោរបស់អ្នក។",
              "ជ្រើសរើស**ប្រភេទអាជីវកម្ម**។ MarketChain នឹងបើកមុខងារដែលអាជីវកម្មប្រភេទនោះត្រូវការ ដូចជាជម្រើសភេសជ្ជៈសម្រាប់ហាងកាហ្វេ ឬលេខ IMEI សម្រាប់ហាងទូរស័ព្ទ។",
              "ជ្រើសរើសរបៀបកំណត់តម្លៃ៖ **Markup** (បូក % លើថ្លៃដើម) ឬ **Margin** (% នៃតម្លៃលក់ដែលជាប្រាក់ចំណេញ)។",
              "ជ្រើសរើសរូបិយប័ណ្ណសម្រាប់បង្ហាញតម្លៃ៖ **USD** ឬ **KHR**។",
              "បង្កើត**គណនីអ្នកគ្រប់គ្រង** (Administrator) ដែលអ្នកនឹងប្រើចូល។ រក្សាពាក្យសម្ងាត់ទុកនៅកន្លែងសុវត្ថិភាព។",
              "ជ្រើស **Start fresh** ដើម្បីបញ្ចូលទំនិញផ្ទាល់ខ្លួន ឬ **Try with demo data** ដើម្បីហាត់ប្រើជាមួយទំនិញគំរូជាមុនសិន។",
            ],
          },
          { type: "image", id: "setup-business-type", alt: "ការជ្រើសរើសប្រភេទអាជីវកម្ម ពេលរៀបចំលើកដំបូង", capture: "First-run setup, on the Business type step, with the list open." },
          { type: "tip", text: "មិនទាន់ប្រាកដ? សាកល្បងជាមួយទិន្នន័យគំរូ (demo data) ជាមុនសិន។ វាបំពេញហាងដោយទំនិញគំរូតាមប្រភេទអាជីវកម្មរបស់អ្នក ដើម្បីឱ្យអ្នកសាកល្បងដោយគ្មានហានិភ័យ។" },
          { type: "plan", text: "Free មានហាងគំរូបី៖ Clothes Shop, Mini-Mart និង Phone Accessories។ **Starter** មានទាំងអស់។" },
        ],
      },
      {
        id: "store-profile",
        title: "២. បញ្ចូលព័ត៌មានហាង",
        blocks: [
          { type: "path", text: "System Setting › General" },
          { type: "p", text: "បញ្ចូលឈ្មោះហាង អាសយដ្ឋាន លេខទូរស័ព្ទ និងឡូហ្គោ។ ព័ត៌មានទាំងនេះត្រូវបានព្រីននៅខាងលើវិក្កយបត្រគ្រប់សន្លឹក ដូច្នេះសូមពិនិត្យឱ្យបានត្រឹមត្រូវ។" },
          { type: "plan", text: "Free ព្រីនឈ្មោះហាងលើវិក្កយបត្រ។ ឡូហ្គោព្រីនចាប់ពី **Starter**។" },
          { type: "image", id: "settings-general", alt: "ព័ត៌មានហាង នៅក្នុង System Setting ផ្ទាំង General", capture: "System Setting › General with the company information filled in." },
        ],
      },
      {
        id: "exchange-rate",
        title: "៣. កំណត់អត្រាប្តូរប្រាក់",
        edition: "desktop",
        blocks: [
          { type: "path", text: "POS › ឈ្មោះរបស់អ្នក (ខាងស្តាំលើ) › Exchange Rate" },
          { type: "p", text: "បញ្ចូលចំនួនរៀលដែលអ្នកទិញ និងលក់សម្រាប់ ១ ដុល្លារ។ POS ប្រើអត្រានេះដើម្បីទទួលប្រាក់ និងអាប់លុយជាទាំង USD និង KHR។" },
          { type: "warning", text: "POS មិនអាចទទួលការទូទាត់បានទេ រហូតដល់អ្នកកំណត់អត្រាប្តូរប្រាក់។ សូមកែប្រែវារាល់ពេលអត្រារបស់អ្នកផ្លាស់ប្តូរ។" },
          { type: "image", id: "pos-exchange-rate", alt: "ផ្ទាំងអត្រាប្តូរប្រាក់ក្នុង POS", capture: "POS, profile menu › Exchange Rate window with buy and sell rates." },
        ],
      },
      {
        id: "store-features",
        title: "៤. បើកមុខងារដែលអ្នកប្រើ",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Store Features" },
          { type: "p", text: "កុងតាក់នីមួយៗបង្ហាញ ឬលាក់មុខងារមួយនៅទូទាំងកម្មវិធី។ ប្រភេទអាជីវកម្មរបស់អ្នកបានបើកមុខងារដែលប្រើញឹកញាប់រួចហើយ។ សូមបិទមុខងារដែលអ្នកមិនប្រើ ដើម្បីឱ្យអេក្រង់សាមញ្ញសម្រាប់បុគ្គលិក។" },
          { type: "plan", text: "មុខងារដែលមានស្លាក **Starter** ឬ **Standard** ដំណើរការនៅពេលអ្នកដំឡើងទៅគម្រោងនោះ។ ការបើកបិទរបស់អ្នកត្រូវបានរក្សាទុក។" },
          { type: "image", id: "settings-store-features", alt: "កុងតាក់ Store Features", capture: "System Setting › Store Features, showing the Items and Sales & POS switches." },
        ],
      },
      {
        id: "item-lists",
        title: "៥. បង្កើតឯកតា ប្រភេទទំនិញ ម៉ាក និងប្រភេទធាតុ",
        blocks: [
          { type: "path", text: "System Setting › Modules › Items Management" },
          { type: "p", text: "រៀបចំបញ្ជីដែលទំនិញនឹងជ្រើសរើសពី។ ធ្វើវាម្តងមុនបញ្ចូលទំនិញ ដើម្បីឱ្យទំនិញទាំងអស់ត្រូវបានចាត់ថ្នាក់ដូចគ្នា។" },
          {
            type: "list",
            items: [
              "**Units of Measurement (ឯកតា)៖** របៀបរាប់ ដូចជា ដុំ ពែង ដប ប្រអប់ ឬគីឡូ។",
              "**Categories (ប្រភេទទំនិញ)៖** ក្រុមដែលបុគ្គលិកចុចនៅលើអេក្រង់ POS ដូចជា កាហ្វេ នំចំណីអាហារ ឬអាវយឺត។",
              "**Brands (ម៉ាក)៖** ស្រេចចិត្ត មានប្រយោជន៍សម្រាប់ទូរស័ព្ទ គ្រឿងសំអាង និងភេសជ្ជៈ។",
              "**Item Types (ប្រភេទធាតុ)៖** ស្លាកស្រេចចិត្តសម្រាប់ប្រភេទទំនិញ ដូចជា ផលិតផលរូបវន្ត គ្រឿងបន្លាស់ ឬសម្ភារៈប្រើប្រាស់។ វាជួយឱ្យអ្នកតម្រៀប និងច្រោះទំនិញ ប៉ុន្តែមិនផ្លាស់ប្តូររបៀបរក្សាស្តុកទំនិញទេ។",
              "**Item Option (ជម្រើសទំនិញ)៖** ទំហំ និងពណ៌សម្រាប់ទំនិញដែលលក់ជាប្រភេទផ្សេងៗ ដូចជា S / M / L។",
            ],
          },
          { type: "plan", text: "Free មានឯកតារហូតដល់ 3។ **Starter** មិនកំណត់ចំនួន។ ទំហំ និងពណ៌ជាជម្រើសទំនិញ ត្រូវការ **Standard**។" },
          { type: "image", id: "settings-items-management", alt: "ការកំណត់ Items Management", capture: "System Setting › Modules › Items Management with the list of entries." },
        ],
      },
      {
        id: "items",
        title: "៦. បញ្ចូលទំនិញ",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "បញ្ចូលឈ្មោះទំនិញ និងឈ្មោះជាភាសាខ្មែរ ប្រសិនបើអ្នកចង់ឱ្យវាបង្ហាញលើវិក្កយបត្រ។",
              "ជ្រើសរើសប្រភេទទំនិញ និងឯកតា។",
              "ស្កេន ឬវាយ**បាកូដ** ឬទុកចោលទទេ ដើម្បីលក់ដោយចុចលើទំនិញ។",
              "បញ្ចូល**ថ្លៃដើម** និង**តម្លៃលក់**។",
              "សម្រាប់អ្វីដែលអ្នកមិនរក្សាទុកក្នុងស្តុក ដូចជាថ្លៃជួសជុល ឬថ្លៃដឹកជញ្ជូន សូមកំណត់ **Product or Service** ជា Service។",
              "រក្សាទុក រួចបញ្ចូលទំនិញបន្ទាប់។",
            ],
          },
          { type: "image", id: "item-form", alt: "ទម្រង់បញ្ចូលទំនិញថ្មី", capture: "Inventory › Items › New Item, with name, category, unit, barcode and price filled in." },
          { type: "tip", text: "ចាប់ផ្តើមជាមួយទំនិញលក់ដាច់ជាងគេ ២០ មុខ ដើម្បីឱ្យអ្នកបើកហាងបានលឿន។ បញ្ចូលទំនិញផ្សេងទៀតនៅពេលទំនេរ។" },
          { type: "plan", text: "ទំនិញប្រភេទ Service ត្រូវការ **Standard**។" },
        ],
      },
      {
        id: "opening-stock",
        title: "៧. បញ្ចូលស្តុកដំបូង",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "Inventory › Stock Movement › Stock In" },
          { type: "p", text: "រាប់ទំនិញនៅលើធ្នើរបស់អ្នក ហើយកត់ត្រាជា Stock In មួយ។ បន្ថែមទំនិញនីមួយៗជាមួយបរិមាណ និងថ្លៃដើម រួចចុច **Submit All Items**។" },
          { type: "warning", text: "Stock movement ដែលបាន Submit ហើយ មិនអាចកែប្រែបានទេ។ សូមពិនិត្យបរិមាណមុនពេល Submit។ ប្រសិនបើមានកំហុស សូមកែដោយ Stock In ឬ Stock Out ថ្មី។" },
          { type: "image", id: "stock-in", alt: "ទម្រង់ Stock In ជាមួយបរិមាណដំបូង", capture: "Inventory › Stock Movement › Stock In with several lines, before Submit All Items." },
        ],
      },
      {
        id: "prices",
        title: "៨. ពិនិត្យតម្លៃ",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Inventory › Pricing Management" },
          { type: "p", text: "មើលថ្លៃដើម តម្លៃលក់ និងប្រាក់ចំណេញរបស់ទំនិញទាំងអស់នៅក្នុងបញ្ជីតែមួយ ហើយកែតម្លៃដោយមិនចាំបាច់បើកទំនិញម្តងមួយៗ។" },
          { type: "image", id: "pricing-management", alt: "បញ្ជី Pricing Management", capture: "Inventory › Pricing Management with cost, price and margin columns." },
        ],
      },
      {
        id: "khqr",
        title: "៩. ទទួលការទូទាត់តាម KHQR",
        edition: "desktop",
        plan: "STARTER",
        blocks: [
          { type: "path", text: "System Setting › Bakong Integration" },
          { type: "p", text: "បន្ថែមគណនីធនាគារដែលទទួលប្រាក់តាម Bakong KHQR។ បន្ទាប់មក POS នឹងបង្ហាញ QR កូដ ដែលអតិថិជនអាចស្កេនដោយកម្មវិធីធនាគារណាមួយនៅកម្ពុជា។" },
          { type: "plan", text: "Free ទទួលតែសាច់ប្រាក់។ បើអ្នកបានបន្ថែមធនាគារពីមុន វានៅតែប្រើបាន៖ អតិថិជនស្កេនរូប QR របស់ធនាគារ រួចវាយបញ្ចូលចំនួនទឹកប្រាក់។" },
          { type: "image", id: "settings-bakong", alt: "ការកំណត់ Bakong Integration", capture: "System Setting › Bakong Integration with one receiving bank added." },
        ],
      },
      {
        id: "printers",
        title: "១០. ភ្ជាប់ម៉ាស៊ីនព្រីន",
        edition: "desktop",
        blocks: [
          { type: "path", text: "POS › ឈ្មោះរបស់អ្នក (ខាងស្តាំលើ) › Printer Setting" },
          {
            type: "list",
            items: [
              "**Printer Setting៖** ម៉ាស៊ីនព្រីនវិក្កយបត្រ 80 mm នៅតុគិតលុយ។",
              "**A5 Printer Setting៖** វិក្កយបត្រ A5 សម្រាប់ការលក់ពី Sales › New Sale។",
              "ជ្រើសរើសម៉ាស៊ីនព្រីន ព្រីនសាកល្បង ហើយបើក Silent printing ដើម្បីព្រីនដោយមិនបង្ហាញផ្ទាំងសួរ។",
            ],
          },
          { type: "plan", text: "ការបើកថតលុយ និង Sales › New Sale ត្រូវការ **Starter**។" },
          { type: "image", id: "pos-printer-setting", alt: "ការកំណត់ម៉ាស៊ីនព្រីនវិក្កយបត្រ", capture: "POS, profile menu › Printer Setting with a printer chosen and the test print button." },
        ],
      },
      {
        id: "staff",
        title: "១១. បន្ថែមបុគ្គលិក",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "User Management" },
          { type: "p", text: "ផ្តល់គណនីផ្ទាល់ខ្លួនដល់អ្នកគិតលុយម្នាក់ៗ ដើម្បីឱ្យការលក់ និងវេននីមួយៗបង្ហាញថាអ្នកណាជាអ្នកធ្វើ។ កុំចែករំលែកពាក្យសម្ងាត់អ្នកគ្រប់គ្រងឱ្យសោះ។" },
          { type: "plan", text: "Free និង Starter ប្រើបានគណនីតែមួយ។" },
          { type: "image", id: "user-management", alt: "បញ្ជី User Management", capture: "User Management with an administrator and two cashier accounts." },
        ],
      },
      {
        id: "first-day",
        title: "១២. ថ្ងៃលក់ដំបូង",
        blocks: [
          {
            type: "steps",
            items: [
              "បើក **Sales › POS** ហើយបើកវេន (shift) ដោយបញ្ចូលសាច់ប្រាក់ដែលមាននៅក្នុងថត។",
              "លក់សាកល្បងមួយ ហើយព្រីនវិក្កយបត្រ។ ពិនិត្យឈ្មោះហាង តម្លៃ និងប្រាក់អាប់។",
              "លក់ធម្មតាពេញមួយថ្ងៃ។",
              "ពេលបិទហាង រាប់ប្រាក់ក្នុងថត ហើយបិទវេន។ ប្រៀបធៀបជាមួយ **Report › Sales Report**។",
            ],
          },
          { type: "image", id: "pos-sale", alt: "អេក្រង់ POS កំពុងលក់", capture: "Sales › POS with a few items in the cart and the Pay button visible." },
        ],
      },
      {
        id: "backup",
        title: "១៣. ការពារទិន្នន័យរបស់អ្នក",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Backup & Security" },
          { type: "p", text: "កម្មវិធីកុំព្យូទ័ររក្សាទិន្នន័យរបស់អ្នកនៅលើកុំព្យូទ័រនេះ។ សូមបើកការបម្រុងទុក (backup) ហើយបន្ថែមការបម្រុងទុកលើ Cloud ដើម្បីអាចស្តារហាងវិញ ប្រសិនបើកុំព្យូទ័រខូច ឬបាត់។" },
          { type: "warning", text: "សូមកត់ត្រាពាក្យសម្ងាត់ backup ហើយរក្សាទុកនៅកន្លែងសុវត្ថិភាព។ បើគ្មានវាទេ ការបម្រុងទុកលើ Cloud មិនអាចស្តារវិញបានទេ។" },
          { type: "image", id: "settings-backup", alt: "ការកំណត់ Backup & Security", capture: "System Setting › Backup & Security with local and cloud backup turned on." },
        ],
      },
    ],
  },
};

export default gettingStarted;
