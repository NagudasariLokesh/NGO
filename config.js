/**
 * Site settings.
 * Edit the values here to change the trust name, contact details,
 * the WhatsApp numbers used by the buttons and the pre-typed messages.
 *
 * WhatsApp numbers: country code + number, no "+" and no spaces.
 */
window.NGO = {
  name: "Arun Kumar Seva Trust",
  tagline: "Care, dignity and a family for every elder",
  email: "info@arunkumarseva.org",

  // Founder card on the home page.
  // PLACEHOLDER: replace the name, role and photo (images/founder.jpg is a sample photo) with the real ones.
  // To use a new photo, put the file in images/ and change "photo" (for example "images/founder.jpg").
  founder: {
    name: "Arun Kumar",
    role: "Founder",
    photo: "images/founder.jpg"
  },

  // Text sent along with the Share button
  shareText: "Help support old age homes and children's homes in Visakhapatnam.",

  // Which number each button sends its message to.
  // (The Need Help "Talk to concerned person" button uses the number in js/cases.js.)
  whatsapp: {
    oldAgeDonate: "917601059161", // Donate buttons on Old Age Homes
    childrenDonate: "918179775966", // Donate buttons on Children's Homes
    listNgo: "919515881194" // "List your NGO" button
  },

  // Donation categories shown on each home's page.
  // Old age homes and children's homes have different lists.
  categories: {
    oldAge: [
      { icon: "food", label: "Food", text: "Donate food or a meal for the residents." },
      { icon: "medicine", label: "Medicines", text: "Donate medicines for the residents." },
      { icon: "blanket", label: "Blankets & Clothes", text: "Donate blankets and clothes for the residents." },
      { icon: "calendar", label: "Monthly Support", text: "Support the home with a regular monthly contribution." }
    ],
    children: [
      { icon: "book", label: "Education Support", text: "Support the education of the children." },
      { icon: "food", label: "Food", text: "Donate food or a meal for the children." },
      { icon: "clothes", label: "Clothes & Supplies", text: "Donate clothes and supplies for the children." },
      { icon: "calendar", label: "Monthly Support", text: "Support the home with a regular monthly contribution." }
    ]
  },

  // Donation packages shown on each home's page.
  // TEST AMOUNTS: every amount below is a placeholder (test: true). Replace them
  // with the real amounts and remove "test: true" so the "Test amount" label disappears.
  packages: {
    oldAge: [
      { icon: "food", label: "Sponsor a Meal", text: "Sponsor a meal for the residents.", amount: 500, test: true },
      { icon: "medicine", label: "Medicine Support", text: "Help cover medicines for the residents.", amount: 1000, test: true },
      { icon: "blanket", label: "Blanket Kit", text: "Provide blankets for the residents.", amount: 1500, test: true },
      { icon: "calendar", label: "Monthly Care Sponsor", text: "Support the home's care for one month.", amount: 5000, test: true }
    ],
    children: [
      { icon: "food", label: "Sponsor a Meal", text: "Sponsor a meal for the children.", amount: 500, test: true },
      { icon: "book", label: "School Supplies Kit", text: "Provide school supplies for a child.", amount: 1000, test: true },
      { icon: "book", label: "Education Sponsor", text: "Support a child's education.", amount: 2500, test: true },
      { icon: "calendar", label: "Monthly Care Sponsor", text: "Support the home's care for one month.", amount: 5000, test: true }
    ]
  },

  // Pre-typed WhatsApp messages. {item}, {home}, {package}, {amount}, {person}, {hospital}, {contact}, {worker} and {role} are filled in by the page.
  messages: {
    donateTo: "I would like to donate for {item} at {home}. Please share the details of donation process.",
    donatePackage: "I would like to donate the {package} package (Rs. {amount}) at {home}. Please share the details of donation process.",
    listNgo: "I want to list my NGO, please share me the details.",
    contactHome: "Hello {home}, I saw {worker} ({role}) on Arun Kumar Seva Trust and would like to help. Please tell me how I can support.",
    talkToConcerned: "Hello {contact}, I saw the case of {person} ({hospital}) on Arun Kumar Seva Trust and would like to help. Please tell me how I can support."
  }
};
