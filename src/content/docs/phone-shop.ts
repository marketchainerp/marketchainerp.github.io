import type { DocGuide } from "./types";

const phoneShop: DocGuide = {
  slug: "phone-shop",
  icon: "smartphone",
  minutes: 20,
  en: {
    title: "Phone shop & repair setup",
    summary: "Sell phones with IMEI numbers and warranty, run repair tickets from drop-off to pickup, and keep a list of your customers.",
    description:
      "How to set up MarketChain for a phone and accessories shop: IMEI and serial numbers, warranty, repair tickets, deposits, linked services, item packages and customers.",
    audience: "Phone and accessories shops, phone repair shops, electronics stores",
    sections: [
      {
        id: "before",
        title: "Before you start",
        blocks: [
          { type: "p", text: "Finish the **Getting started** guide first. This guide covers what is different for a phone shop." },
          { type: "p", text: "When you chose **Phone Accessories** as your business type, MarketChain turned on **IMEI & serial numbers**, **Repair tickets**, **Linked services**, **Item packages** and the **Product or Service** choice for items." },
          { type: "plan", text: "Most of this guide needs **Standard**: IMEI numbers, repairs, services and packages." },
        ],
      },
      {
        id: "features",
        title: "1. Check your phone shop features",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Store Features" },
          {
            type: "list",
            items: [
              "**Item serial tracking settings:** record the IMEI or serial number of every phone sold.",
              "**Repair tickets:** shows **Sales › Repairs** in the menu.",
              "**Linked services:** add a service automatically with an item, such as fitting with a screen protector.",
              "**Item packages:** sell a set of items at one price.",
              "**Enable option for choose Service or Goods:** needed for labour and other services.",
            ],
          },
        ],
      },
      {
        id: "phones",
        title: "2. Add phones with IMEI and warranty",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "Enter the model, such as iPhone 13 128GB, with its brand and category.",
              "Set **IMEI or serial number** to IMEI for phones, or Serial for other devices.",
              "Enter the **Warranty (days)**, such as 365. It prints on the receipt next to each IMEI.",
              "Enter the cost and price, save, and add the stock with **Stock In**.",
            ],
          },
          { type: "warning", text: "Items with an IMEI or serial number are sold from **Sales › New Sale**, not from the POS, so each number is recorded." },
          { type: "image", id: "phone-item-imei", alt: "Phone item with IMEI and warranty", capture: "Inventory › Items, editing a phone with IMEI or serial number set to IMEI and Warranty (days) filled in." },
        ],
      },
      {
        id: "services",
        title: "3. Add services and link them",
        plan: "STANDARD",
        blocks: [
          { type: "p", text: "Create your labour and service fees as items with **Product or Service** set to Service, such as Screen replacement labour or Screen protector fitting." },
          { type: "p", text: "Then open an item, such as a tempered-glass screen protector, and choose its **Linked services**. When the item is sold, its services are added too. The cashier can remove them." },
          {
            type: "table",
            head: ["Item", "Type", "Linked services"],
            rows: [
              ["Tempered glass – iPhone 13", "Product", "Screen protector fitting $1.00"],
              ["iPhone 13 screen", "Product", "Screen replacement labour $15.00"],
              ["Screen protector fitting", "Service", "—"],
            ],
          },
          { type: "image", id: "phone-linked-services", alt: "Linked services on an item", capture: "Inventory › Items, editing a screen protector with a fitting service chosen under Linked services." },
        ],
      },
      {
        id: "packages",
        title: "4. Create packages (optional)",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "p", text: "A package sells several items together at one price, such as a phone with a case, charger and screen protector. Set **Item Option** to Package and add its parts. Selling the package takes each part out of stock." },
          { type: "tip", text: "Packages are sold from **Sales › New Sale** and print on an A5 receipt. Connect an A5 printer first (POS › your name › A5 Printer Setting)." },
        ],
      },
      {
        id: "selling",
        title: "5. Sell a phone",
        plan: "STARTER",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Sales › All Sales › New Sale" },
          {
            type: "steps",
            items: [
              "Type the customer's phone number or name. Choose them from the list, or choose **+ Add customer** for someone new.",
              "Add the phone and scan its IMEI. Add accessories and services.",
              "Choose **pay now**, or save it as unpaid and take a **deposit** if the customer collects it later.",
              "Print the A5 receipt with the IMEI and warranty.",
            ],
          },
          { type: "plan", text: "Scanning an IMEI, services and packages need **Standard**." },
          { type: "image", id: "phone-new-sale", alt: "New Sale with a phone and IMEI", capture: "Sales › New Sale with a customer, a phone line with its IMEI, and a case." },
        ],
      },
      {
        id: "repairs",
        title: "6. Take in a repair",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Sales › Repairs › New Repair" },
          {
            type: "steps",
            items: [
              "Enter the customer's phone and name. Earlier customers are suggested as you type.",
              "Enter the device model, IMEI, colour, condition, accessories left with you, and the problem.",
              "Choose the technician and the warranty for the repair.",
              "Save and print the **claim slip** for the customer.",
              "As the work goes on, move the ticket through **Received → Checking → Waiting parts → Repairing → Ready**.",
              "Add parts and labour, and take a deposit if needed. When the customer picks up, take payment and mark it **Picked up**.",
            ],
          },
          { type: "warning", text: "Do not write the phone's passcode on the ticket. Ask the customer when the technician needs it." },
          { type: "image", id: "phone-repair-ticket", alt: "Repair ticket form", capture: "Sales › Repairs › New Repair with customer, device, IMEI, problem and technician filled in." },
          { type: "image", id: "phone-claim-slip", alt: "Printed repair claim slip", capture: "Photo or print preview of a repair claim slip." },
        ],
      },
      {
        id: "customers",
        title: "7. Keep your customer list",
        plan: "STARTER",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Sales › Customers" },
          { type: "p", text: "Every customer saved on a sale or repair is added here, one per phone number. Open a customer to see their sales, repairs and total paid. Set a customer Inactive to stop suggesting them." },
          { type: "image", id: "phone-customers", alt: "Customer list", capture: "Sales › Customers with a few customers, their orders and total paid." },
        ],
      },
      {
        id: "imei-lookup",
        title: "8. Look up a phone by IMEI",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Inventory › IMEI Lookup" },
          { type: "p", text: "Scan or type an IMEI to see when it was sold, to whom, and its warranty, or its repair history. Use it when a customer comes back with a warranty claim." },
        ],
      },
    ],
  },
  km: {
    title: "ការរៀបចំសម្រាប់ហាងទូរស័ព្ទ និងជួសជុល",
    summary: "លក់ទូរស័ព្ទជាមួយលេខ IMEI និងការធានា គ្រប់គ្រងសំបុត្រជួសជុលចាប់ពីទទួលរហូតដល់ប្រគល់ ហើយរក្សាបញ្ជីអតិថិជនរបស់អ្នក។",
    description:
      "របៀបរៀបចំ MarketChain សម្រាប់ហាងទូរស័ព្ទ និងគ្រឿងបន្លាស់៖ លេខ IMEI និងលេខសៀរៀល ការធានា សំបុត្រជួសជុល ប្រាក់កក់ សេវាភ្ជាប់ កញ្ចប់ទំនិញ និងអតិថិជន។",
    audience: "ហាងទូរស័ព្ទ និងគ្រឿងបន្លាស់ ហាងជួសជុលទូរស័ព្ទ ហាងអេឡិចត្រូនិក",
    sections: [
      {
        id: "before",
        title: "មុនពេលចាប់ផ្តើម",
        blocks: [
          { type: "p", text: "សូមបញ្ចប់របៀបប្រើ **ចាប់ផ្តើមប្រើ** ជាមុនសិន។ របៀបប្រើនេះនិយាយពីអ្វីដែលខុសគ្នាសម្រាប់ហាងទូរស័ព្ទ។" },
          { type: "p", text: "នៅពេលអ្នកជ្រើស **Phone Accessories** ជាប្រភេទអាជីវកម្ម MarketChain បានបើក **IMEI & serial numbers**, **Repair tickets**, **Linked services**, **Item packages** និងជម្រើស **Product or Service** សម្រាប់ទំនិញ។" },
          { type: "plan", text: "ភាគច្រើននៃរបៀបប្រើនេះត្រូវការ **Standard**៖ លេខ IMEI ការជួសជុល សេវា និងកញ្ចប់ទំនិញ។" },
        ],
      },
      {
        id: "features",
        title: "១. ពិនិត្យមុខងារហាងទូរស័ព្ទ",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "System Setting › Store Features" },
          {
            type: "list",
            items: [
              "**Item serial tracking settings៖** កត់ត្រាលេខ IMEI ឬលេខសៀរៀលនៃទូរស័ព្ទនីមួយៗដែលលក់។",
              "**Repair tickets៖** បង្ហាញ **Sales › Repairs** នៅក្នុងម៉ឺនុយ។",
              "**Linked services៖** បន្ថែមសេវាដោយស្វ័យប្រវត្តិជាមួយទំនិញ ដូចជាថ្លៃបិទកញ្ចក់ជាមួយកញ្ចក់ការពារអេក្រង់។",
              "**Item packages៖** លក់ទំនិញជាឈុតក្នុងតម្លៃតែមួយ។",
              "**Enable option for choose Service or Goods៖** ត្រូវការសម្រាប់ថ្លៃជួសជុល និងសេវាផ្សេងៗ។",
            ],
          },
        ],
      },
      {
        id: "phones",
        title: "២. បញ្ចូលទូរស័ព្ទជាមួយ IMEI និងការធានា",
        plan: "STANDARD",
        blocks: [
          { type: "path", text: "Inventory › Items › New Item" },
          {
            type: "steps",
            items: [
              "បញ្ចូលម៉ូដែល ដូចជា iPhone 13 128GB ជាមួយម៉ាក និងប្រភេទ។",
              "កំណត់ **IMEI or serial number** ជា IMEI សម្រាប់ទូរស័ព្ទ ឬ Serial សម្រាប់ឧបករណ៍ផ្សេងទៀត។",
              "បញ្ចូល **Warranty (days)** ដូចជា 365។ វានឹងព្រីនលើវិក្កយបត្រក្បែរលេខ IMEI នីមួយៗ។",
              "បញ្ចូលថ្លៃដើម និងតម្លៃលក់ រក្សាទុក ហើយបញ្ចូលស្តុកដោយ **Stock In**។",
            ],
          },
          { type: "warning", text: "ទំនិញដែលមានលេខ IMEI ឬលេខសៀរៀល ត្រូវលក់តាម **Sales › New Sale** មិនមែនតាម POS ទេ ដើម្បីឱ្យលេខនីមួយៗត្រូវបានកត់ត្រា។" },
          { type: "image", id: "phone-item-imei", alt: "ទូរស័ព្ទដែលមាន IMEI និងការធានា", capture: "Inventory › Items, editing a phone with IMEI or serial number set to IMEI and Warranty (days) filled in." },
        ],
      },
      {
        id: "services",
        title: "៣. បញ្ចូលសេវា ហើយភ្ជាប់វា",
        plan: "STANDARD",
        blocks: [
          { type: "p", text: "បង្កើតថ្លៃជួសជុល និងថ្លៃសេវាជាទំនិញដែល **Product or Service** ជា Service ដូចជា ថ្លៃប្តូរអេក្រង់ ឬថ្លៃបិទកញ្ចក់ការពារ។" },
          { type: "p", text: "បន្ទាប់មកបើកទំនិញ ដូចជាកញ្ចក់ការពារអេក្រង់ ហើយជ្រើស **Linked services** របស់វា។ ពេលលក់ទំនិញនោះ សេវារបស់វាក៏ត្រូវបានបន្ថែមដែរ។ អ្នកគិតលុយអាចដកវាចេញបាន។" },
          {
            type: "table",
            head: ["ទំនិញ", "ប្រភេទ", "សេវាភ្ជាប់"],
            rows: [
              ["កញ្ចក់ការពារ – iPhone 13", "Product", "ថ្លៃបិទកញ្ចក់ $1.00"],
              ["អេក្រង់ iPhone 13", "Product", "ថ្លៃប្តូរអេក្រង់ $15.00"],
              ["ថ្លៃបិទកញ្ចក់", "Service", "—"],
            ],
          },
          { type: "image", id: "phone-linked-services", alt: "សេវាភ្ជាប់លើទំនិញ", capture: "Inventory › Items, editing a screen protector with a fitting service chosen under Linked services." },
        ],
      },
      {
        id: "packages",
        title: "៤. បង្កើតកញ្ចប់ទំនិញ (ស្រេចចិត្ត)",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "p", text: "កញ្ចប់មួយលក់ទំនិញច្រើនមុខជាមួយគ្នាក្នុងតម្លៃតែមួយ ដូចជាទូរស័ព្ទជាមួយស្រោម សាកថ្ម និងកញ្ចក់ការពារ។ កំណត់ **Item Option** ជា Package ហើយបន្ថែមផ្នែករបស់វា។ ការលក់កញ្ចប់នឹងកាត់ផ្នែកនីមួយៗចេញពីស្តុក។" },
          { type: "tip", text: "កញ្ចប់ត្រូវលក់តាម **Sales › New Sale** ហើយព្រីនលើវិក្កយបត្រ A5។ សូមភ្ជាប់ម៉ាស៊ីនព្រីន A5 ជាមុនសិន (POS › ឈ្មោះរបស់អ្នក › A5 Printer Setting)។" },
        ],
      },
      {
        id: "selling",
        title: "៥. លក់ទូរស័ព្ទ",
        plan: "STARTER",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Sales › All Sales › New Sale" },
          {
            type: "steps",
            items: [
              "វាយលេខទូរស័ព្ទ ឬឈ្មោះអតិថិជន។ ជ្រើសពីបញ្ជី ឬចុច **+ Add customer** សម្រាប់អតិថិជនថ្មី។",
              "បន្ថែមទូរស័ព្ទ ហើយស្កេនលេខ IMEI របស់វា។ បន្ថែមគ្រឿងបន្លាស់ និងសេវា។",
              "ជ្រើស **បង់ឥឡូវ** ឬរក្សាទុកជាមិនទាន់បង់ ហើយយក**ប្រាក់កក់** ប្រសិនបើអតិថិជនមកយកពេលក្រោយ។",
              "ព្រីនវិក្កយបត្រ A5 ដែលមានលេខ IMEI និងការធានា។",
            ],
          },
          { type: "plan", text: "ការស្កេន IMEI សេវា និងកញ្ចប់ទំនិញ ត្រូវការ **Standard**។" },
          { type: "image", id: "phone-new-sale", alt: "New Sale ជាមួយទូរស័ព្ទ និង IMEI", capture: "Sales › New Sale with a customer, a phone line with its IMEI, and a case." },
        ],
      },
      {
        id: "repairs",
        title: "៦. ទទួលការជួសជុល",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Sales › Repairs › New Repair" },
          {
            type: "steps",
            items: [
              "បញ្ចូលលេខទូរស័ព្ទ និងឈ្មោះអតិថិជន។ អតិថិជនចាស់នឹងត្រូវបានណែនាំពេលអ្នកវាយ។",
              "បញ្ចូលម៉ូដែលឧបករណ៍ IMEI ពណ៌ ស្ថានភាព គ្រឿងបន្លាស់ដែលទុកជាមួយអ្នក និងបញ្ហា។",
              "ជ្រើសរើសជាងជួសជុល និងរយៈពេលធានាសម្រាប់ការជួសជុល។",
              "រក្សាទុក ហើយព្រីន **claim slip** (ប័ណ្ណទទួល) ឱ្យអតិថិជន។",
              "ពេលការងារដំណើរការ សូមប្តូរស្ថានភាពសំបុត្រ **Received → Checking → Waiting parts → Repairing → Ready**។",
              "បន្ថែមគ្រឿងបន្លាស់ និងថ្លៃជួសជុល ហើយយកប្រាក់កក់បើចាំបាច់។ ពេលអតិថិជនមកយក ទទួលការទូទាត់ ហើយសម្គាល់ **Picked up**។",
            ],
          },
          { type: "warning", text: "កុំសរសេរលេខសម្ងាត់ទូរស័ព្ទលើសំបុត្រ។ សូមសួរអតិថិជននៅពេលជាងត្រូវការវា។" },
          { type: "image", id: "phone-repair-ticket", alt: "ទម្រង់សំបុត្រជួសជុល", capture: "Sales › Repairs › New Repair with customer, device, IMEI, problem and technician filled in." },
          { type: "image", id: "phone-claim-slip", alt: "ប័ណ្ណទទួលការជួសជុលដែលបានព្រីន", capture: "Photo or print preview of a repair claim slip." },
        ],
      },
      {
        id: "customers",
        title: "៧. រក្សាបញ្ជីអតិថិជន",
        plan: "STARTER",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Sales › Customers" },
          { type: "p", text: "អតិថិជនគ្រប់រូបដែលបានរក្សាទុកលើការលក់ ឬការជួសជុល ត្រូវបានបន្ថែមនៅទីនេះ ម្នាក់ក្នុងលេខទូរស័ព្ទមួយ។ បើកអតិថិជនម្នាក់ ដើម្បីមើលការលក់ ការជួសជុល និងសរុបប្រាក់ដែលបានបង់។ កំណត់អតិថិជនជា Inactive ដើម្បីឈប់ណែនាំពួកគេ។" },
          { type: "image", id: "phone-customers", alt: "បញ្ជីអតិថិជន", capture: "Sales › Customers with a few customers, their orders and total paid." },
        ],
      },
      {
        id: "imei-lookup",
        title: "៨. ស្វែងរកទូរស័ព្ទតាម IMEI",
        plan: "STANDARD",
        edition: "desktop",
        blocks: [
          { type: "path", text: "Inventory › IMEI Lookup" },
          { type: "p", text: "ស្កេន ឬវាយលេខ IMEI ដើម្បីមើលថាវាត្រូវបានលក់ពេលណា ឱ្យអ្នកណា និងការធានារបស់វា ឬប្រវត្តិជួសជុលរបស់វា។ ប្រើវានៅពេលអតិថិជនត្រឡប់មកវិញដើម្បីទាមទារការធានា។" },
        ],
      },
    ],
  },
};

export default phoneShop;
