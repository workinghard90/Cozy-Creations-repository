// GENERATED public Start Here data — source of truth is Cozy HQ
// data/products.json (generate.py). Public variant only: draft/unreleased
// products and post-purchase web-app links are excluded by construction.
// Regenerate from products.json; do not hand-edit product facts here.

export interface StartHereProduct {
  id: string;
  name: string;
  price: string;
  buy_url: string;
  what_it_is: string;
  open_steps: string[];
  backup_steps: string[];
  help_steps: string[];
  faq: [string, string][];
  unverified: string[];
  free_sample_url?: string;
  apk_file?: string;
}

export const SUPPORT_EMAIL = "cozycreationsbyautumn@gmail.com";

export const START_HERE_PRODUCTS: StartHereProduct[] = [
  {
    "id": "readytoturn",
    "name": "ReadyToTurn",
    "price": "$19.99 one-time, no subscription",
    "buy_url": "https://payhip.com/b/3J4zV",
    "what_it_is": "Maintenance jobs, photos, parts and PDF records for rental/home turnover work. Records live on your device/browser \u2014 no account, no cloud sync from us.",
    "open_steps": [
      "Android: install the APK file from your Payhip purchase (ReadyToTurn-0.2.0-final.apk), then open ReadyToTurn.",
      "iPhone: open the web-app link in your Payhip purchase in Safari, tap Share, scroll down, tap Add to Home Screen, then open ReadyToTurn from its new icon. Use that icon day-to-day.",
      "Desktop: open the web-app link in your Payhip purchase in Chrome, Edge, Safari or Firefox and bookmark it, or install/add it as an app if your browser offers that.",
      "Make one test record first so you can see how jobs, checklists and parts work before relying on it."
    ],
    "backup_steps": [
      "Export a backup inside the app regularly and keep it somewhere separate from your phone (email it to yourself, or save it to a computer/cloud drive you control).",
      "Back up before updating, switching phones, clearing browser/Safari website data, or deleting the app/Home Screen icon.",
      "Never uninstall the Android app to update it \u2014 install the newer APK over the existing app, or you may lose your records.",
      "Records do not sync automatically between phone and computer. Use Backup/Restore inside the app to move records.",
      "Do not clear Safari website data for this site without a current backup \u2014 clearing it can delete your records, and we cannot recover them for you."
    ],
    "help_steps": [
      "Email cozycreationsbyautumn@gmail.com with: app version, phone/computer model, Android/iOS version, APK or web app, what you tapped, and what happened.",
      "A screenshot helps \u2014 cover anything private first. Never send your password or payment details.",
      "If you see 'Records are already open in another tab or window': close other tabs/windows of the app, keep one open, then reopen/refresh. Do not clear browser data to fix it.",
      "30-day any-reason refunds. First load and updates need internet; true offline use is not guaranteed yet."
    ],
    "faq": [
      [
        "Where is my data?",
        "On this device / in this browser. There is no account and no cloud sync from us."
      ],
      [
        "How do I move to a new phone/computer?",
        "Export a backup on the old one, restore it on the new one."
      ],
      [
        "I cleared browser data \u2014 can you recover my records?",
        "No. Restore from your backup file."
      ],
      [
        "Does it work on Android?",
        "Yes \u2014 included and tested. Install the APK from your Payhip purchase."
      ],
      [
        "Does it sync with the printable Toolkit forms?",
        "No. They complement each other (app = digital jobs/photos/PDF; Toolkit = printable forms) but do not sync."
      ]
    ],
    "unverified": [
      "Desktop checkout and PDF reopening on Windows \u2014 not yet verified (desktop buyer-path test deferred until Autumn is back at Windows).",
      "PWA redeploy of Dec 18 dependency bumps + iPhone Safari PDF check after redeploy \u2014 pending, bundled into one redeploy."
    ],
    "apk_file": "ReadyToTurn-0.2.0-final.apk"
  },
  {
    "id": "readytoroll",
    "name": "ReadyToRoll",
    "price": "$19.99 one-time, no subscription",
    "buy_url": "https://payhip.com/b/cS97j",
    "what_it_is": "Vehicle service records, expenses, reminders and PDF records for your cars. Records live on your device/browser \u2014 no account, no cloud sync from us.",
    "open_steps": [
      "Android: install the APK file from your Payhip purchase (ReadyToRoll-0.2.0-final.apk), then open ReadyToRoll.",
      "iPhone: open the web-app link in your Payhip purchase in Safari, tap Share, scroll down, tap Add to Home Screen, then open ReadyToRoll from its new icon. Use that icon day-to-day.",
      "Desktop: open the web-app link in your Payhip purchase in Chrome, Edge, Safari or Firefox and bookmark it, or install/add it as an app if your browser offers that.",
      "Add one test vehicle/record first so you can see how services and expenses work before relying on it."
    ],
    "backup_steps": [
      "Export a backup inside the app regularly and keep it somewhere separate from your phone (email it to yourself, or save it to a computer/cloud drive you control).",
      "Back up before updating, switching phones, clearing browser/Safari website data, or deleting the app/Home Screen icon.",
      "Never uninstall the Android app to update it \u2014 install the newer APK over the existing app, or you may lose your records.",
      "Records do not sync automatically between phone and computer. Use Backup/Restore inside the app to move records.",
      "Do not clear Safari website data for this site without a current backup \u2014 clearing it can delete your records, and we cannot recover them for you."
    ],
    "help_steps": [
      "Email cozycreationsbyautumn@gmail.com with: app version, phone/computer model, Android/iOS version, APK or web app, what you tapped, and what happened.",
      "A screenshot helps \u2014 cover anything private first. Never send your password or payment details.",
      "If you see 'Records are already open in another tab or window': close other tabs/windows of the app, keep one open, then reopen/refresh. Do not clear browser data to fix it.",
      "30-day any-reason refunds. First load and updates need internet; true offline use is not guaranteed yet."
    ],
    "faq": [
      [
        "Where is my data?",
        "On this device / in this browser. There is no account and no cloud sync from us."
      ],
      [
        "How do I move to a new phone/computer?",
        "Export a backup on the old one, restore it on the new one."
      ],
      [
        "I cleared browser data \u2014 can you recover my records?",
        "No. Restore from your backup file."
      ],
      [
        "Does it work on Android?",
        "Yes \u2014 included and tested. Install the APK from your Payhip purchase."
      ]
    ],
    "unverified": [
      "Desktop checkout and PDF reopening on Windows \u2014 not yet verified (desktop buyer-path test deferred until Autumn is back at Windows).",
      "PWA redeploy of Dec 18 dependency bumps + iPhone Safari PDF check after redeploy \u2014 pending, bundled into one redeploy."
    ],
    "apk_file": "ReadyToRoll-0.2.0-final.apk"
  },
  {
    "id": "maintenance-toolkit",
    "name": "Maintenance & Turnover Toolkit",
    "price": "$14.99 (code ProductLaunchSale = 25% off through 2026-12-31)",
    "buy_url": "https://payhip.com/b/yP0NK",
    "what_it_is": "Five reusable printable/fillable forms: walkthrough, repair punch list, parts & measurements, final checks, and handoff. A free Repair Punch List sample is available before you buy.",
    "open_steps": [
      "Download the files from your Payhip purchase and save them somewhere you can find again (not only in your downloads folder).",
      "Open a form, fill it in on screen or print it blank and write by hand \u2014 whichever fits the job.",
      "Start with the walkthrough, then the repair punch list. Parts & measurements, final checks and handoff follow the job to completion."
    ],
    "backup_steps": [
      "Keep the original blank files safe and work from copies, so you always have a clean form to reuse.",
      "Save filled forms with the property/job name and date in the file name, and keep a second copy separate from your phone/computer.",
      "If you lose your download, email support with your purchase email \u2014 do not buy it again first."
    ],
    "help_steps": [
      "Email cozycreationsbyautumn@gmail.com with your purchase email, which form, and what happened (won't open, won't print, fields not working).",
      "Tell us your device and whether you opened it in a browser, a PDF app, or printed it.",
      "Never send your password or payment details."
    ],
    "faq": [
      [
        "Is there a free sample?",
        "Yes \u2014 the free Repair Punch List sample: https://payhip.com/b/n1Ope"
      ],
      [
        "Does it sync with ReadyToTurn?",
        "No. They complement each other (Toolkit = printable forms; ReadyToTurn = digital jobs/photos/PDF) but do not sync."
      ],
      [
        "Can I reuse the forms?",
        "Yes \u2014 keep the blanks safe and work from copies for each job."
      ]
    ],
    "unverified": [
      "Free-sample PDF refresh after the 2026-12-31 sale ends \u2014 scheduled, not done yet."
    ],
    "free_sample_url": "https://payhip.com/b/n1Ope"
  },
  {
    "id": "vehicle-logbook",
    "name": "Vehicle Maintenance Logbook",
    "price": "Paperback $9.99 / Hardcover $15.99 (Amazon)",
    "buy_url": "https://cozycreationsbyautumn.com/shop",
    "what_it_is": "A printed logbook for recording vehicle maintenance by hand. Sold through Amazon; see the shop for the current listing link.",
    "open_steps": [
      "Fill in your vehicle details on the first pages so every entry that follows is tied to the right car.",
      "Log each service as it happens: date, mileage, work done, parts, and cost.",
      "Keep receipts with the book or photograph them into your phone for backup."
    ],
    "backup_steps": [
      "A paper book has no automatic backup \u2014 photograph completed pages now and then, or keep a simple phone note of major services.",
      "Store it somewhere dry and findable (glove box or with your vehicle paperwork)."
    ],
    "help_steps": [
      "For printing/shipping problems with an Amazon order, use Amazon's order help first \u2014 they handle delivery and returns.",
      "For questions about the logbook itself, email cozycreationsbyautumn@gmail.com."
    ],
    "faq": [
      [
        "Paperback or hardcover?",
        "Same logbook inside; hardcover ($15.99) lasts longer in a glove box, paperback is $9.99."
      ]
    ],
    "unverified": []
  },
  {
    "id": "business-mileage-logbook",
    "name": "Business Mileage Logbook",
    "price": "Standard $9.99 / Compact $9.99 (Amazon)",
    "buy_url": "https://cozycreationsbyautumn.com/shop",
    "what_it_is": "A printed logbook for recording business mileage by hand, in Standard and Compact editions. Sold through Amazon; see the shop for current listing links.",
    "open_steps": [
      "Record each trip as you take it: date, start/end, miles, and purpose.",
      "Total your miles at the end of each week or month while the trips are fresh."
    ],
    "backup_steps": [
      "Photograph completed pages monthly \u2014 paper has no automatic backup, and mileage records matter at tax time.",
      "Keep the book in the vehicle you drive for work so entries happen in the moment."
    ],
    "help_steps": [
      "For printing/shipping problems with an Amazon order, use Amazon's order help first.",
      "For questions about the logbook itself, email cozycreationsbyautumn@gmail.com."
    ],
    "faq": [
      [
        "Standard or Compact?",
        "Both are $9.99; Compact fits smaller spaces, Standard gives more writing room."
      ]
    ],
    "unverified": []
  }
];
