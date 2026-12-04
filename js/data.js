/**
 * Directory data.
 * Details are taken from public information and may have changed.
 * To add or edit a home, change the entries below. The page updates itself.
 *
 * Fields:
 *   id       Short unique name used in the page link (no spaces)
 *   name     Organisation name
 *   sub      Short description / parent organisation
 *   area     Locality in Visakhapatnam
 *   address  Full address
 *   phones   List of phone numbers (shown as text, not as buttons)
 *   email    Optional
 *   note     Optional note, e.g. something to verify
 *   tags     Short highlights
 *   points   Key facts
 *
 * Optional fields (a section is hidden when its field is missing):
 *   contactPerson  Name and role of the concerned person
 *   website        Official website link
 *   whatsapp       The home's own WhatsApp number (country code + number)
 *   count          { value: 51, note: "where this number comes from" }
 *   photos         ["images/home.jpg", ...]
 *   bank           { bankName, accountName, accountNumber, ifsc, upi }
 */
window.HOMES = {
  oldAge: [
    {
      id: "vanaprastam",
      name: "Vanaprastam Old Age Home",
      sub: "RBL Foundation",
      area: "Ayyappa Nagar / Kapparada",
      address:
        "37-11-7, Pattabhi Reddy Thota, near Government Polytechnic College, Kapparada Road, Ayyappa Nagar, Visakhapatnam 530007",
      phones: ["+91 96666 22288"],
      email: "vanaprastam@gmail.com",
      contactPerson: "Robbi Srinivasa Rao, Managing Trustee",
      website: "https://www.vanaprastam.in/",
      count: { value: 51, note: "Reported by the home on its website" },
      note: "",
      tags: ["Free care for residents", "Medicines & healthcare", "Companionship"],
      points: [
        "Public charitable trust (reg. no. 62/2015), founded 2011; the home opened in 2012.",
        "Supports abandoned, destitute and ailing senior citizens.",
        "Reports 51 elders in residence and 500+ supported since 2012.",
        "Welcomes monthly and in-kind support. Visits by calling the Managing Trustee."
      ]
    },
    {
      id: "srinija",
      name: "Srinija Retirement Homes",
      sub: "Retirement home & old age home",
      area: "Dwaraka Nagar / Rama Talkies Road",
      address:
        "8, Sai Krupa Apartments, 48-6, Rama Talkies Road, opposite Shivalayam Temple, Srinagar, Dwaraka Nagar, Visakhapatnam 530016",
      phones: ["+91 90595 95022", "+91 89191 06992"],
      email: "srinijaretirementhomes@gmail.com",
      note: "",
      count: { value: 25, note: "Test data. Replace with the real number." },
      tags: ["Assisted living", "Physiotherapy", "Nursing support"],
      points: [
        "Listed as a retirement home / assisted-living facility.",
        "Ask about accommodation, daily-living help, nursing, meals and emergency response.",
        "Fees, capacity and admission criteria are not published. Ask directly."
      ]
    },
    {
      id: "sri-vaishnavi",
      name: "Sri Vaishnavi Retirement Homes",
      sub: "Senior living",
      area: "MVP Colony, Sector 4",
      address:
        "Flat 46, A.P.G.O. Colony, Sector 4, MVP Colony, Visakhapatnam 530017 (behind the Indian Oil petrol bunk, Isukathota)",
      phones: ["+91 96666 00858"],
      email: "",
      note: "",
      count: { value: 30, note: "Test data. Replace with the real number." },
      tags: ["Vegetarian meals", "Activities", "Palliative care"],
      points: [
        "Listed as a retirement / senior-living home with assisted-living support.",
        "Services described: meals, health monitoring, recreation, physiotherapy, geriatric support.",
        "Confirm services at this exact branch, plus fees and vacancy."
      ]
    },
    {
      id: "visakha-life-care",
      name: "Visakha Life Care Old Age Home",
      sub: "& Homecare Services",
      area: "Seethammadara, Doctors Colony",
      address:
        "Door No. 55-9-01, Hill View Doctors Colony, Seethammadara, Visakhapatnam 530013",
      phones: ["+91 98482 99968"],
      email: "",
      note: "",
      count: { value: 20, note: "Test data. Replace with the real number." },
      tags: ["Residential care", "Homecare", "Caregiver support"],
      points: [
        "Listed as a retirement home and home-health-care service.",
        "Offers residential elderly care and caregiving support at home.",
        "Ask about bed availability, nursing, doctor visits and charges."
      ]
    }
  ],

  children: [
    {
      id: "sos-childrens-village",
      name: "SOS Children's Village Visakhapatnam",
      sub: "SOS Children's Villages India",
      area: "Nerellavalasa, Bheemunipatnam",
      address:
        "Beach Road, Nerellavalasa Rural, Bheemunipatnam, Visakhapatnam district 531163 (confirm the visitor entrance before travel)",
      phones: ["+91 89332 29165"],
      email: "",
      website: "https://www.soschildrensvillages.in/",
      note: "Number is from a public listing. Verify with SOS India.",
      count: { value: 60, note: "Test data. Replace with the real number." },
      tags: ["Family-based care", "Education", "Youth support"],
      points: [
        "Family-like alternative care instead of a dormitory-style orphanage.",
        "Covers education, health, child development and preparation for independent adulthood.",
        "Ask SOS India about approved sponsorship and volunteering. Visits follow child-protection rules."
      ]
    },
    {
      id: "don-bosco",
      name: "Don Bosco Navajeevan Bala Bhavan",
      sub: "Vizag Navajeevan Bala Bhavan Society",
      area: "Allipuram, South Jail Road",
      address:
        "D. No. 33-1-35, South Jail Road, Nerella Koneru, Allipuram, Visakhapatnam 530004",
      phones: ["+91 94948 70066", "0891-2729259"],
      email: "recvizagnavajeevandonbosco@gmail.com",
      website: "https://www.donboscovizag.org/",
      note: "Society Reg. No. 1095 of 2005 (Salesian directory)",
      count: { value: 45, note: "Test data. Replace with the real number." },
      tags: ["Shelter", "Bridge schooling", "Skill training"],
      points: [
        "Shelter for street and school-going children; rehabilitation for at-risk youth.",
        "Evening tuition, bridge schooling for dropouts and street outreach.",
        "Contact the centre first about needs, visiting hours and sponsorship. Reconfirm numbers."
      ]
    },
    {
      id: "spoorthi",
      name: "Spoorthi Orphanage",
      sub: "AIM Spoorthi Welfare Society",
      area: "Old Gajuwaka",
      address:
        "M.G. Road, behind Holy Cross Church, Panthulugarimeda, Old Gajuwaka, Visakhapatnam 530026 (unverified lead; confirm before travelling)",
      phones: ["+91 99511 39166"],
      email: "",
      note: "Legal entity and address are not confirmed.",
      count: { value: 35, note: "Test data. Replace with the real number." },
      tags: ["Listed orphanage", "Verify before visiting"],
      points: [
        "A public directory links this number to an orphanage in Visakhapatnam.",
        "Current services, capacity, registration and facilities are not confirmed.",
        "Do not transfer money until the legal entity and bank account are verified."
      ]
    },
    {
      id: "care-and-love",
      name: "Care & Love Orphanage",
      sub: "Special-needs residential care",
      area: "Madhavadhara, VUDA Layout",
      address: "39-33-21/4, VUDA Layout, Madhavadhara, Visakhapatnam 530018",
      phones: ["+91 89127 33711"],
      email: "",
      note: "",
      count: { value: 22, note: "Children and women supported, reported earlier. Confirm the current number." },
      tags: ["Special education", "Physiotherapy", "Life skills"],
      points: [
        "Residential care for vulnerable children, including those with intellectual disabilities and hearing impairments.",
        "Food, daily care, check-ups, therapy and basic education; vocational activities like stitching and candle-making.",
        "Reports about 22 children and women supported by 12 staff (historical figure). Call first for current needs."
      ]
    }
  ]
};
