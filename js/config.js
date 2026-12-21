/**
 * Wedding Invitation Configuration
 * Details extracted from the official invitation card of
 * Pramodya Pasiduni & Ashan Anjana.
 */
window.WEDDING_CONFIG = {
  couple: {
    bride: "Pramodya Pasiduni",
    brideShort: "Pramodya",
    groom: "Ashan Anjana",
    groomShort: "Ashan",
    monogram: "P & A",
    hashtag: "#PramodyaAndAshan2027",
  },
  parents: {
    bride: "Mr. & Mrs. O. P. Rohana Dharmapriya",
    groom: "Mr. & Mrs. G. P. A. G. Gunasekara",
    invitationLine: "cordially invite you to attend the marriage of their children",
  },
  schedule: {
    dateISO: "2027-05-13",
    weekday: "Thursday",
    day: "13",
    month: "May",
    year: "2027",
    displayDate: "Thursday, 13 May 2027",
    displayTime: "From 9:30 a.m. to 4:00 p.m.",
    timezone: "Asia/Colombo",
    utcOffset: "+05:30",
    arrivalTime24: "09:30",
    poruwaTime24: "10:12",
    endTime24: "16:00",
    poruwaLabel: "10:12 a.m.",
    events: [
      {
        id: "arrival",
        time: "09:30 a.m.",
        title: "Arrival & Traditional Welcome",
        subtitle: "Polhena Grand Resort & Banquet",
        description:
          "Warm greetings with refreshments as family and dear friends gather before the auspicious hour.",
        highlight: false,
      },
      {
        id: "poruwa",
        time: "10:12 a.m.",
        title: "Poruwa Ceremony (Nakath)",
        subtitle: "The Auspicious Union",
        description:
          "Set to the sacred time of 10:12 a.m., our traditional Sri Lankan Poruwa ritual honors both families through Jayamangala Gatha chants, Ashtaka blessings, and the exchange of vows.",
        highlight: true,
        expandable: true,
      },
      {
        id: "toast",
        time: "11:45 a.m.",
        title: "Traditional Oil Lamp & Champagne Toast",
        subtitle: "Grand Banquet Hall",
        description:
          "Lighting of the ceremonial brass oil lamp (Pahana), cutting of the wedding cake, and joyful family portraits.",
        highlight: false,
      },
      {
        id: "feast",
        time: "12:30 p.m.",
        title: "Wedding Luncheon & Celebration",
        subtitle: "Until 4:00 p.m.",
        description:
          "An afternoon of coastal hospitality, curated Sri Lankan and international cuisine, music, and heartfelt memories.",
        highlight: false,
      },
    ],
  },
  poruwaRituals: [
    {
      title: "Ashtaka & Magul Bera",
      note: "Rhythmic traditional drums herald the auspicious moment as the couple ascends the decorated Poruwa platform.",
    },
    {
      title: "Exchange of Rings & Ath Pen",
      note: "Symbolic pledges of unity and harmony as fingers are tied with a golden thread and poured with blessed water.",
    },
    {
      title: "Kirikada Hela & Kiri Bath",
      note: "Honoring parents with gratitude and sharing traditional milk rice to bless the new home with prosperity.",
    },
    {
      title: "Jayamangala Gatha",
      note: "Melodious chanting of sacred stanzas wishing the couple a lifetime of peace, strength, and companionship.",
    },
  ],
  venue: {
    name: "Polhena Grand Resort & Banquet",
    city: "Matara, Sri Lanka",
    fullAddress: "Polhena Grand Resort & Banquet, Matara, Sri Lanka",
    mapQuery: "Polhena Grand Resort & Banquet Matara Sri Lanka",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Polhena+Grand+Resort+%26+Banquet+Matara+Sri+Lanka",
    note: "Nestled near the tranquil turquoise waters of Polhena Beach in Matara — approximately 10 minutes from Matara town and accessible via the Southern Expressway (E01).",
    highlights: [
      { label: "Location", value: "Matara, Southern Province" },
      { label: "Nearest Coast", value: "Polhena Beach" },
      { label: "Dress Guidance", value: "Formal / Traditional Festive" },
      { label: "Celebration", value: "Daytime • 9:30 a.m. – 4:00 p.m." },
    ],
  },
  rsvp: {
    mode: "REGRETS ONLY",
    note: "Your presence is our greatest blessing. Kindly let us know only if you are unable to attend.",
    contacts: [
      {
        name: "Ashan",
        fullName: "Ashan Anjana",
        role: "Groom",
        displayPhone: "0702720521",
        e164: "+94702720521",
        waNumber: "94702720521",
      },
      {
        name: "Pramodya",
        fullName: "Pramodya Pasiduni",
        role: "Bride",
        displayPhone: "0712433019",
        e164: "+94712433019",
        waNumber: "94712433019",
      },
    ],
  },
  calendar: {
    title: "Wedding of Pramodya Pasiduni & Ashan Anjana",
    description:
      "Mr. & Mrs. O. P. Rohana Dharmapriya together with Mr. & Mrs. G. P. A. G. Gunasekara cordially invite you to the marriage of Pramodya Pasiduni & Ashan Anjana.\n\nPoruwa Ceremony: 10:12 a.m.\nVenue: Polhena Grand Resort & Banquet, Matara\n\nRSVP (Regrets Only): Ashan 0702720521 / Pramodya 0712433019",
  },
  defaultGuestLabel: "Honored Guest & Family",
};
