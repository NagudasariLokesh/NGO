/**
 * Support Workers: people who can be supported, each linked to a home.
 * TEST DATA ONLY. Every name and detail below is invented.
 * Replace these with real, verified entries before the site goes live.
 * To add or edit a worker, change the entries below. The page updates itself.
 *
 * Fields:
 *   id         Short unique name (no spaces)
 *   name       Worker's name
 *   role       What the worker does, e.g. "Night caregiver"
 *   group      "community" (community worker) or "staff" (home staff)
 *   homeId     id of the home in js/data.js. The Contact button goes to this home.
 *   situation  Short note on their situation
 *   help       { kind, text }  kind is "Financial help", "Essentials" or "Training or jobs"
 *   photo      Photo file. These are sample stock photos: replace each with the real photo,
 *              e.g. "images/lakshmi.jpg". A grey placeholder shows when this is missing.
 */
window.WORKERS = [
  {
    id: "test-worker-1",
    photo: "images/workers/test-worker-1.jpg",
    name: "Lakshmi Devi",
    role: "Daily-wage cook",
    group: "community",
    homeId: "vanaprastam",
    situation: "Cooks meals for a living and lost work during a long illness. Needs help to cover this month's costs.",
    help: { kind: "Financial help", text: "About ₹8,000 for rent and food this month." }
  },
  {
    id: "test-worker-2",
    photo: "images/workers/test-worker-2.jpg",
    name: "Ramu",
    role: "Rickshaw puller",
    group: "community",
    homeId: "sos-childrens-village",
    situation: "His rickshaw needs repairs and he cannot work until it is fixed. He supports a family of five.",
    help: { kind: "Essentials", text: "Rickshaw repair cost and a month of groceries." }
  },
  {
    id: "test-worker-3",
    photo: "images/workers/test-worker-3.jpg",
    name: "Parvathi",
    role: "Domestic helper",
    group: "community",
    homeId: "don-bosco",
    situation: "Wants to learn tailoring to earn a steadier income, but cannot afford the course fees.",
    help: { kind: "Training or jobs", text: "A 3-month tailoring course and a sewing machine." }
  },
  {
    id: "test-worker-4",
    photo: "images/workers/test-worker-4.jpg",
    name: "Sunitha",
    role: "Night caregiver",
    group: "staff",
    homeId: "srinija",
    situation: "Looks after residents at night. Her own child needs school supplies and fees this term.",
    help: { kind: "Financial help", text: "School fees and books for her child." }
  },
  {
    id: "test-worker-5",
    photo: "images/workers/test-worker-5.jpg",
    name: "Chandra Rao",
    role: "Home attendant",
    group: "staff",
    homeId: "visakha-life-care",
    situation: "Has worked at the home for many years on a small salary and needs help with a medical bill.",
    help: { kind: "Essentials", text: "Medicines and a health check-up." }
  },
  {
    id: "test-worker-6",
    photo: "images/workers/test-worker-6.jpg",
    name: "Radha",
    role: "Kitchen helper",
    group: "staff",
    homeId: "care-and-love",
    situation: "Wants to become a trained nursing assistant to care for the children better.",
    help: { kind: "Training or jobs", text: "Nursing assistant course fees." }
  }
];
