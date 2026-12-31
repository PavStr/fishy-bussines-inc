window.SITE_CONFIG = Object.freeze({
  brand: {
    name: "Mo i Rana Sardinerklubb",
    tagline:
      "Lokal forening for fellesskap, arrangementer og sardinsk alvor.",
    intro: ""
  },
  purpose: {
    paragraphs: [
      "Mo i Rana Sardinerklubb er en frivillig forening i Mo i Rana. Klubben samler mennesker gjennom åpne arrangementer, lokal tilstedeværelse og en tydelig identitet bygget på orden, fellesskap og et passende mål av hermetisk alvor.",
      "Foreningen skal være inkluderende, synlig og virksom. Den arbeider med arrangementer, samarbeid og offentlig nærvær, og gjør dette med den høytidelige unøkternheten som bare en sardinerklubb kan forsvare.",
      "Vedtektene er foreningens styrende dokument. Denne siden er den korte, offentlige versjonen."
    ],
    statutes: {
      label: "Vedtekter",
      href: "assets/docs/vedtekter-mo-i-rana-sardinerklubb.pdf"
    }
  },
  membership: {
    intro: "Opptak i klubben skjer i tre ordnede trinn.",
    steps: [
      {
        label: "1. Fyll ut innmeldingsskjemaet",
        description: "Innmeldingen går til styret.",
        linkText: "Åpne skjemaet",
        href: "https://docs.google.com/forms/d/e/1FAIpQLScV_EBb4yrTWKA-y1Agejogu7QV1D4IYwvVlRHFmlFYwdU9_g/viewform"
      },
      {
        // Confirm the Vipps number with the treasurer, then replace the last sentence.
        label: "2. Betal kontingenten",
        description: "150 kr for 2026/27. Betalingsinformasjon kommer her."
      },
      {
        label: "3. Bli med i Facebook-gruppen",
        description: "Der kunngjøres arrangementene. Styret tar kontakt og ønsker deg velkommen.",
        linkText: "Åpne gruppen",
        href: "https://www.facebook.com/groups/sardinerklubben"
      }
    ]
  },
  officialLinks: [
    {
      label: "Facebook",
      description: "Kunngjøringer og bevegelser i stimen",
      href: "https://www.facebook.com/groups/sardinerklubben"
    },
    {
      label: "Brønnøysundregisteret",
      description: "Formell eksistens",
      href: "https://virksomhet.brreg.no/nb/oppslag/underenheter/934310640"
    },
    {
      label: "Vedtekter",
      description: "PDF",
      href: "assets/docs/vedtekter-mo-i-rana-sardinerklubb.pdf"
    }
  ],
  contacts: {
    intro:
      "Skriftlige henvendelser bes rettet til korrekt funksjon. Klubben etterstreber ordnede kommunikasjonslinjer og ber om at saken angis med nødvendig unøkternhet.",
    items: [
      {
        role: "Styret",
        value: "board@moirana.sk",
        href: "mailto:board@moirana.sk"
      },
      {
        role: "Presse",
        value: "press@moirana.sk",
        href: "mailto:press@moirana.sk"
      }
    ]
  },
  events: {
    // Use a published CSV feed for public event data.
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vR08JCwF80ToEVl_THNZ66bpDrVP-a5hLCBPRW4khtHS1mQYCRmo3GATc-RgNjUWwxZGB0Fx2_JFn1u/pub?gid=0&single=true&output=csv",
    sheetId: "",
    tabName: "Events",
    timezone: "Europe/Oslo",
    featuredLabel: "Fremhevet arrangement",
    featuredCta: "Klikk her for å få opp påmeldingskjema!",
    emptyMessage: "Ingen kommende arrangementer er kunngjort."
  },
  footer: ""
});
