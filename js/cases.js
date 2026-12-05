/**
 * Need Help cases: hospitalized people who need assistance.
 * TEST DATA ONLY. Every name, number and detail below is invented.
 * Replace these with real, verified cases before the site goes live.
 * To add or edit a case, change the entries below. The page updates itself.
 *
 * Fields:
 *   id         Short unique name (no spaces)
 *   name       Person's name
 *   situation  Short description of the situation
 *   hospital   Hospital name
 *   area       Locality
 *   needed     Final amount needed (rupees, number)
 *   photo      Photo file. These are sample stock photos: replace each with the real photo,
 *              e.g. "images/ramesh.jpg". A grey placeholder shows when this is missing.
 *   concerned  { name, relation, phone }  The concerned person
 *   bank       { accountName, bankName, accountNumber, ifsc, upi }  (optional)
 */
window.CASES = [
  {
    id: "test-case-1",
    photo: "images/patients/test-case-1.jpg",
    name: "Ramesh Babu",
    situation: "Admitted after a road accident and needs surgery on his leg. The family cannot afford the operation.",
    hospital: "City Care Hospital",
    area: "Dwaraka Nagar",
    needed: 150000,
    concerned: { name: "Sita Devi", relation: "Wife", phone: "+91 90000 00001" },
    bank: {
      accountName: "Sita Devi",
      bankName: "Test Bank",
      accountNumber: "000000000001",
      ifsc: "TEST0000001",
      upi: "test1@upi"
    }
  },
  {
    id: "test-case-2",
    photo: "images/patients/test-case-2.jpg",
    name: "Lakshmi Narayana",
    situation: "Elderly patient receiving dialysis three times a week. Needs help with the monthly treatment cost.",
    hospital: "Sri Sai Kidney Centre",
    area: "MVP Colony",
    needed: 60000,
    concerned: { name: "Ravi Kumar", relation: "Son", phone: "+91 90000 00002" },
    bank: {
      accountName: "Ravi Kumar",
      bankName: "Test Bank",
      accountNumber: "000000000002",
      ifsc: "TEST0000002",
      upi: "test2@upi"
    }
  },
  {
    id: "test-case-3",
    photo: "images/patients/test-case-3.jpg",
    name: "Baby of Anitha",
    situation: "Newborn in the neonatal care unit for breathing support. The family needs help with hospital bills.",
    hospital: "Little Hearts Hospital",
    area: "Gajuwaka",
    needed: 90000,
    concerned: { name: "Anitha", relation: "Mother", phone: "+91 90000 00003" },
    bank: {
      accountName: "Anitha",
      bankName: "Test Bank",
      accountNumber: "000000000003",
      ifsc: "TEST0000003"
    }
  },
  {
    id: "test-case-4",
    photo: "images/patients/test-case-4.jpg",
    name: "Suresh Kumar",
    situation: "Recovering from a heart operation and needs medicines and follow-up care for the next few months.",
    hospital: "Vizag Heart Institute",
    area: "Seethammadara",
    needed: 40000,
    concerned: { name: "Padma", relation: "Sister", phone: "+91 90000 00004" }
  },
  {
    id: "test-case-5",
    photo: "images/patients/test-case-5.jpg",
    name: "Venkata Rao",
    situation: "Undergoing treatment for a stroke and needs physiotherapy and medicines for the next few months.",
    hospital: "Apollo Test Hospital",
    area: "Siripuram",
    needed: 75000,
    concerned: { name: "Kavitha", relation: "Daughter", phone: "+91 90000 00005" },
    bank: {
      accountName: "Kavitha",
      bankName: "Test Bank",
      accountNumber: "000000000005",
      ifsc: "TEST0000005",
      upi: "test5@upi"
    }
  },
  {
    id: "test-case-6",
    photo: "images/patients/test-case-6.jpg",
    name: "Meena Kumari",
    situation: "Admitted for a major operation and needs help with the surgery and hospital stay costs.",
    hospital: "Sunrise Test Hospital",
    area: "Madhurawada",
    needed: 120000,
    concerned: { name: "Naresh", relation: "Husband", phone: "+91 90000 00006" },
    bank: {
      accountName: "Naresh",
      bankName: "Test Bank",
      accountNumber: "000000000006",
      ifsc: "TEST0000006"
    }
  }
];
