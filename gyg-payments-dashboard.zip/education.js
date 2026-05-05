/* ─── Education overlay content & logic ─────────────────────────── */
/* Separated from dashboard.js so content editors can update
   copy and scenarios without touching core dashboard logic.       */

var EDU = {
  franchisee: {
    badge: 'Franchisee guide',
    steps: ['Welcome', 'How it works', 'Chargebacks', 'Checklist', 'Done'],
    slides: [
      {
        eyebrow: 'Welcome',
        title: 'Your payments, sorted automatically',
        text: 'As a GYG franchisee, your royalties and marketing levy are collected <strong>automatically at the point of every sale</strong> — before funds reach your account. No manual transfers. No invoices. No surprises.'
      },
      {
        eyebrow: 'How it works',
        title: 'Your settlement, line by line',
        text: 'Every transaction flows through the GYG payments platform. Here\'s exactly how a $1,000 week breaks down: Royalty 6% ($60) + Marketing levy 1.5% ($15) + Processing fee 1.4% ($14) = $89 deductions. <strong>Your net: $911.</strong>'
      },
      {
        eyebrow: 'Chargebacks',
        title: 'What happens when a customer disputes a payment?',
        text: 'A chargeback is when a customer asks their bank to reverse a payment. <strong>The GYG central disputes team manages all chargebacks on your behalf.</strong> In most cases you don\'t need to do anything — if evidence is needed, you\'ll receive a clear notification in the portal.'
      },
      {
        eyebrow: 'Checklist',
        title: 'You\'re almost set — tick these off',
        text: '1. Confirm bank account details in Settings → Payout account.\n2. Download your first settlement report and verify the royalty split.\n3. Share your portal login with your accountant.\n4. Enable chargeback notifications under Settings → Alerts.'
      },
      {
        eyebrow: 'Complete',
        title: 'You\'re all set!',
        text: 'You now understand how your royalties are collected, how your settlement works, and what happens if a chargeback arises. This guide is always available from the help menu.\n\nPortal: payments.guzmanygomez.com.au\nSupport: 1800 GYG PAY · Mon–Sat 7am–9pm'
      }
    ]
  },
  cs: {
    badge: 'Customer service guide',
    steps: ['Overview', 'Royalties', 'Chargebacks', 'Scenarios', 'Sign off'],
    slides: [
      {
        eyebrow: 'For customer service teams',
        title: 'How to explain the payments platform to franchisees',
        text: 'Three concepts to know:\n\n1. <strong>Automatic splits</strong> — royalties and levies are routed at the point of payment, not manually.\n2. <strong>Settlement reports</strong> — every franchisee has a weekly breakdown in the portal; this is the source of truth.\n3. <strong>Centralised chargebacks</strong> — all disputes are handled by the central team, not the franchisee.'
      },
      {
        eyebrow: 'Topic — royalties',
        title: 'Answering royalty questions',
        text: 'If a franchisee says their payout looks wrong:\n\n<strong>Step 1</strong> — Direct them to Portal → Settlements → select the week.\n<strong>Step 2</strong> — Walk through: gross × 6% royalty + 1.5% levy + 1.4% fee = total deductions.\n<strong>Step 3</strong> — If numbers still don\'t match, raise a reconciliation ticket. Do not promise a manual adjustment.'
      },
      {
        eyebrow: 'Topic — chargebacks',
        title: 'Handling chargeback questions',
        text: 'Key phrase to use: <strong>"The GYG disputes team managed this on your behalf — you can see the full case detail in the Chargebacks tab of your portal. No action is needed unless you received a notification requesting evidence."</strong>\n\nIn the CS portal, search by store name or CB reference to see status, amount, reason code, and settlement decision.'
      },
      {
        eyebrow: 'Knowledge check',
        title: 'Quick scenario',
        text: 'A franchisee calls: "I processed $40,000 this week but only received $37,160. Something must be wrong."\n\nCorrect response: Walk through the maths first — $40K × 6% royalty + 1.5% levy + 1.4% fee = $3,560 in deductions, leaving $36,440 net — then verify portal figures together. This resolves most queries on the first call.'
      },
      {
        eyebrow: 'Complete',
        title: 'Guide complete — you\'re ready',
        text: 'You can now handle the most common franchisee payment enquiries.\n\nEscalation path:\n— Payments disputes → central disputes team\n— Rate disputes → Franchise Relations\n— Legal → supervisor approval first\n\nCS portal: cs.payments.guzmanygomez.com.au'
      }
    ]
  }
};
