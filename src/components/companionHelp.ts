/**
 * C06 public help desk — rule-based answers from the PUBLIC knowledge pack
 * only (~/workspace/cozy-hq/companion/companion-knowledge.md, generated from
 * data/products.json). No owner chat, job/sales records, credentials, private
 * notes, or post-purchase web-app links. Nothing typed leaves the device.
 * Keep in sync via the bundled deploy: edit products.json, regenerate,
 * update these rules, run scripts/check-companion-help.mjs.
 */
export type HelpReply = { text: string; link?: { href: string; label: string } };

export const SUPPORT_EMAIL = "cozycreationsbyautumn@gmail.com";
const emailLink = { href: `mailto:${SUPPORT_EMAIL}`, label: "Email support" };
const SALE_END = "2026-12-31";

function saleNote(now: Date): string {
  // Sale runs through Dec 31, 2026 (local date string compare is enough here).
  return now.toISOString().slice(0, 10) <= SALE_END
    ? " $14.99, with 25% off using code ProductLaunchSale through Dec 31, 2026."
    : " $14.99.";
}

type Rule = { match: RegExp; reply: (now: Date) => HelpReply };
const r = (match: RegExp, text: string, link?: HelpReply["link"]): Rule => ({
  match,
  reply: () => ({ text, link }),
});

const RULES: Rule[] = [
  // Unreleased product first, so "toolkit" never sells the wrong Toolkit.
  r(/small business|business toolkit|estimate.*invoice|invoice.*profit/i,
    "The Cozy Small Business Toolkit isn't released yet, so there's nothing to buy or download for it. The Maintenance & Turnover Toolkit forms are the Toolkit that's available now.",
    { href: "/shop", label: "Visit the shop" }),

  // Comparisons before single-product rules.
  r(/(turn|maintenance app).*(toolkit|forms?)|(toolkit|forms?).*(turn|maintenance app)/i,
    "ReadyToTurn is the digital app: maintenance jobs, photos, parts and PDF records on your phone/computer ($19.99 one-time). The Maintenance & Turnover Toolkit is five reusable printable/fillable forms — walkthrough, repair punch list, parts & measurements, final checks, handoff. They complement each other but do not sync. Not sure? Try the free Repair Punch List sample first.",
    { href: "https://payhip.com/b/n1Ope", label: "Get the free sample" }),
  r(/(turn).*(roll)|(roll).*(turn)/i,
    "ReadyToTurn is for properties and turnover/maintenance jobs. ReadyToRoll is for your own vehicles: services, expenses, reminders and PDF records. Both are $19.99 one-time, records stay on your device/browser, and neither needs an account.",
    { href: "/shop", label: "Compare in the shop" }),
  r(/(roll|vehicle app).*(logbook)|(logbook).*(roll|vehicle app)/i,
    "ReadyToRoll is the digital vehicle record app ($19.99 one-time, PDF records, backup/restore). The Vehicle Maintenance Logbook is the printed book you write in by hand ($9.99 paperback / $15.99 hardcover on Amazon). Same job, digital vs paper.",
    { href: "/books-and-logbooks", label: "Books & Logbooks" }),

  r(/difference|compare|which (one|app|should)/i,
    "Quick guide: ReadyToTurn = property/turnover maintenance jobs in an app. ReadyToRoll = your own vehicle records in an app. Maintenance & Turnover Toolkit = printable/fillable forms. Logbooks = printed books you write in. Apps are $19.99 one-time each; the free Repair Punch List sample is a good first try.",
    { href: "/shop", label: "Visit the shop" }),

  // Troubleshooting / recovery before generic topics.
  r(/already open|another tab|another window/i,
    "Close the other tabs/windows of the app, keep just one open, then reopen or refresh. Don't clear browser data to fix it — that can delete your records."),
  r(/cleared|deleted.*(data|records|app|icon)|lost.*(records|data)|recover.*records/i,
    "We can't recover records from our side — there's no account or cloud copy. Restore from your backup file inside the app (Backup/Restore). If you don't have a backup, email support and tell us exactly what happened before buying or reinstalling anything.",
    emailLink),
  r(/lost.*download|download.*(lost|missing|gone|again)|can'?t find.*(download|files?|purchase)/i,
    "Don't buy it again first. Email support with the email address you used for the Payhip purchase and which product it was, and Autumn will help you get back to your files. Never send your password or payment details.",
    emailLink),
  r(/won'?t print|print(ing)? (problem|issue|error)|form.*(won'?t|not) (open|work)|fields? not working/i,
    "Try opening the form in a PDF app rather than only in the browser, and work from a copy so your blank original stays clean. Still stuck? Email support with which form, your device, and whether you opened it in a browser, a PDF app, or printed it.",
    emailLink),
  r(/amazon.*(ship|deliver|return|damaged|refund|order)|shipping|damaged.*book/i,
    "For printing, shipping, delivery or returns on an Amazon order, use Amazon's order help first — they handle that side. For questions about the logbook or book itself, email Cozy support.",
    emailLink),
  r(/offline|no internet|without internet/i,
    "First load and updates need internet, and true offline use isn't guaranteed yet. Keep a current backup exported somewhere separate from your phone."),

  // Start Here: Open -> Back up -> Get help (same three actions everywhere).
  r(/start here|get(ting)? started|how do i (open|use|begin)|first steps?|instructions/i,
    "Start Here, in order: 1) Open the app/product from your Payhip purchase (Android installs the included APK; iPhone/desktop use the web-app link in your buyer files — iPhone: Safari → Share → Add to Home Screen). 2) Back up your records inside the app and keep the file somewhere separate. 3) Get help at " + SUPPORT_EMAIL + ". Make one test record first so you can see how it works.",
    emailLink),
  r(/uninstall|delete the app|update.*app/i,
    "Back up first. On Android, never uninstall to update — install the newer APK over the existing app or you may lose your records. On iPhone, don't delete the Home Screen icon or clear Safari website data without a current backup."),
  r(/install|download|android|iphone|ios|desktop|apk|home screen/i,
    "After purchase, your Payhip buyer files include step-by-step instructions. Android: install the APK file from your own Payhip purchase only. iPhone: open the web-app link in your buyer files in Safari, tap Share, then Add to Home Screen, and use that icon day-to-day. Desktop: open that link in Chrome, Edge, Safari or Firefox and bookmark it. Back up before updating, and never uninstall the Android app to update — install the newer APK over the existing app."),

  // Backup / restore / moving.
  r(/new phone|switch|move.*(phone|computer|device)|transfer/i,
    "Export a backup inside the app on the old phone/computer, keep that file somewhere separate, then restore it inside the app on the new one. Records don't sync automatically between devices, so the backup file is how they move."),
  r(/backup|restore|sync|cloud|privacy|where.*data|my data|account/i,
    "No account and no cloud sync from us — records live on your device/browser. Export a backup inside the app regularly and keep it separate from your phone, especially before updating, switching phones, clearing Safari/browser data, or deleting the app/Home Screen icon. Restoring merges without duplicates. This chat sends nothing anywhere either."),

  // Free sample before paid Toolkit.
  r(/free|sample|try (it|before)/i,
    "Yes — the Repair Punch List sample is free, so you can try a Toolkit form before buying.",
    { href: "https://payhip.com/b/n1Ope", label: "Get the free sample" }),

  // Products.
  r(/ready ?to ?turn|maintenance app|turnover app/i,
    "ReadyToTurn is the maintenance & turnover records app for iPhone, Android, and desktop browser — properties, jobs, checklists, photos, and parts together, then export a clean PDF. $19.99 one-time, no subscription; records stay on your device/browser, so back up regularly.",
    { href: "https://payhip.com/b/3J4zV", label: "Get ReadyToTurn" }),
  r(/ready ?to ?roll|vehicle app|car app|auto care/i,
    "ReadyToRoll is the personal vehicle record app for iPhone, Android, and desktop browser — services, expenses, reminders, photos, and PDF records. $19.99 one-time, no subscription; records stay on your device/browser, so back up regularly.",
    { href: "https://payhip.com/b/cS97j", label: "Get ReadyToRoll" }),
  { match: /toolkit|punch list|forms?|walkthrough|handoff/i,
    reply: (now) => ({ text: "The Maintenance & Turnover Toolkit is five reusable printable/fillable forms: walkthrough, repair punch list, parts & measurements, final checks, and handoff. Keep the blank originals safe and work from copies for each job." + saleNote(now),
      link: { href: "https://payhip.com/b/yP0NK", label: "See the Toolkit" } }) },
  r(/mileage/i,
    "The Business Mileage Logbook is a printed book for recording business mileage by hand — Standard and Compact editions, $9.99 each on Amazon. Compact fits smaller spaces; Standard gives more writing room. Photograph completed pages monthly, since paper has no automatic backup.",
    { href: "/books-and-logbooks", label: "Books & Logbooks" }),
  r(/logbook/i,
    "Printed logbooks are on Amazon: Vehicle Maintenance Logbook ($9.99 paperback / $15.99 hardcover — same inside, hardcover lasts longer in a glove box) and Business Mileage Logbook ($9.99). See Books & Logbooks for current listing links.",
    { href: "/books-and-logbooks", label: "Books & Logbooks" }),
  r(/pip|children|coloring|storybook|\bbooks?\b/i,
    "Both Pip books are available in paperback on Amazon: Pip's Cloud Magic: Coloring Book ($9.99) and Pip’s Cloud Magic: The Missing Rainbow ($12.99). Browse Books & Logbooks for the current links.",
    { href: "/books-and-logbooks", label: "Browse books" }),

  // Money.
  { match: /price|cost|how much|sale|discount|code|subscription/i,
    reply: (now) => ({ text: "ReadyToTurn and ReadyToRoll are $19.99 one-time each, no subscription. The Maintenance & Turnover Toolkit forms are" + saleNote(now) + " Logbooks start at $9.99 on Amazon, and the Repair Punch List sample is free.",
      link: { href: "/shop", label: "Visit the shop" } }) },
  r(/refund|return|guarantee/i,
    "The apps come with a 30-day any-reason refund — email " + SUPPORT_EMAIL + " with your order details. For Amazon book/logbook orders, returns go through Amazon's order help. For anything else, email support before re-buying.",
    emailLink),

  // Support route last among topics, with what to include.
  r(/support|help|contact|email|human|autumn|problem|broken|error/i,
    "Email Autumn at " + SUPPORT_EMAIL + " — that's the one support inbox. Include the product, app version if it's an app, your phone/computer model, what you tapped, and what happened. A screenshot helps — cover anything private first, and never send your password or payment details.",
    emailLink),
  r(/shop|buy|products?|what.*(sell|offer)/i,
    "Cozy Creations by Autumn makes the ReadyToTurn and ReadyToRoll apps, the Maintenance & Turnover Toolkit forms, printed logbooks, and children's/coloring books.",
    { href: "/shop", label: "Visit the shop" }),
];

export const QUICK_QUESTIONS = [
  "Turn vs Toolkit — which one?",
  "Start Here",
  "Back up / new phone",
  "Is there a free sample?",
  "Prices?",
];

export const GREETING =
  "Hi, I'm the Cozy Companion 💜 I answer from Cozy's public product info — comparisons, Start Here steps, backups, downloads, prices and refunds. Anything else, I'll point you to support.";

export function answerCompanion(question: string, now: Date = new Date()): HelpReply {
  const q = question.trim();
  const hit = q ? RULES.find((rule) => rule.match.test(q)) : undefined;
  if (hit) return hit.reply(now);
  return {
    text: "I don't have that one in the public help info, and I won't guess. Email Autumn at " + SUPPORT_EMAIL + " with the product and what happened, and she'll help directly.",
    link: emailLink,
  };
}
