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
 *   needed     Amount needed (rupees, number)
 *   raised     Amount raised so far (rupees, number)
 *   concerned  { name, relation, phone }  The concerned person
 *   bank       { accountName, bankName, accountNumber, ifsc, upi }  (optional)
 */
window.CASES = [
  {
    id: "test-case-1",
    name: "Ramesh Babu",
    situation: "Admitted after a road accident and needs surgery on his leg. The family cannot afford the operation.",
    hospital: "City Care Hospital",
    area: "Dwaraka Nagar",
    needed: 150000,
    raised: 45000,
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
    name: "Lakshmi Narayana",
    situation: "Elderly patient receiving dialysis three times a week. Needs help with the monthly treatment cost.",
    hospital: "Sri Sai Kidney Centre",
    area: "MVP Colony",
    needed: 60000,
    raised: 20000,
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
    name: "Baby of Anitha",
    situation: "Newborn in the neonatal care unit for breathing support. The family needs help with hospital bills.",
    hospital: "Little Hearts Hospital",
    area: "Gajuwaka",
    needed: 90000,
    raised: 62000,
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
    name: "Suresh Kumar",
    situation: "Recovering from a heart operation and needs medicines and follow-up care for the next few months.",
    hospital: "Vizag Heart Institute",
    area: "Seethammadara",
    needed: 40000,
    raised: 5000,
    concerned: { name: "Padma", relation: "Sister", phone: "+91 90000 00004" }
  }
];
