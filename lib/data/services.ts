export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  longDescription: string;
  included: string[];
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "snorydding",
    title: "Snørydding i Bergen",
    shortTitle: "Snørydding",
    icon: "Shovel",
    description:
      "Profesjonell snørydding av innkjørsler, gårdsplasser og adkomstveier. Vi sørger for at du alltid har fri ferdsel.",
    longDescription: `Bergen er kjent for sitt krevende vintervær med mye snø og is. Vår snøryddingstjeneste sikrer at innkjørsler, gårdsplasser og adkomstveier til enhver tid er ryddet og trygge å ferdes på.

Vi tilbyr både faste vinteravtaler og enkeltoppdrag. Med fast vinteravtale kan du slappe av og vite at snøryddingen er tatt hånd om – uansett når det snør. Vi overvåker værvarselet og er ute med maskinene våre så fort det trengs.

Vår profesjonelle snøryddingstjeneste i Bergen passer for private boliger, borettslag, bedrifter og offentlige virksomheter. Vi har moderne utstyr og erfarne fagfolk som kjenner Bergens topografi og vinterforhold godt.`,
    included: [
      "Rydding av innkjørsel og gårdsplass",
      "Fjerning av snø fra adkomstveier",
      "Håndmåking av trappetrinn og inngangspartier",
      "Overvåking av værvarselet",
      "Rask responstid ved snøfall",
      "Fast pris per sesong eller per oppdrag",
    ],
    faqs: [
      {
        question: "Hvor raskt rykker dere ut etter snøfall?",
        answer:
          "Vi overvåker værvarselet kontinuerlig og starter rydding så fort snøfallet er over et avtalt nivå. Normalt er vi ute innen 2-4 timer etter et snøfall av betydning.",
      },
      {
        question: "Tilbyr dere faste vinteravtaler?",
        answer:
          "Ja, vi anbefaler faste sesongavtaler. Da slipper du å tenke på snørydding hele vinteren, og du vet alltid hva det koster.",
      },
      {
        question: "Rydder dere også for private boliger?",
        answer:
          "Absolutt! Vi jobber for både private husholdninger, borettslag, bedrifter og kommunale virksomheter i Bergen.",
      },
    ],
    metaTitle: "Snørydding Bergen | Vintertjenester Bergen av Plenklipperen",
    metaDescription:
      "Profesjonell snørydding i Bergen. Rydding av innkjørsler, gårdsplasser og adkomstveier. Faste vinteravtaler og enkeltoppdrag. Ring 48 414 414.",
  },
  {
    slug: "broytning",
    title: "Brøyting av parkeringsplasser i Bergen",
    shortTitle: "Brøyting",
    icon: "Truck",
    description:
      "Effektiv brøyting av parkeringsplasser og større uteområder med profesjonelt utstyr. For bedrifter, borettslag og kommunale anlegg.",
    longDescription: `Parkeringsplasser og store utearealer krever spesialisert utstyr for effektiv brøyting. Vi har traktorer og plogbiler tilpasset alle størrelser – fra mindre bedriftsparkering til store kjøpesentre og logistikkterminaler i Bergen.

Brøyting av parkeringsplasser er en kritisk tjeneste for bedrifter som ikke kan ha stengt areal på grunn av snø. Vi sørger for at ansatte og kunder alltid har tilgang til parkeringen din, og at arealet er trygt å ferdes på.

Vi tilbyr faste vinteravtaler med garantert responstid, og vi kan tilpasse tjenesten til dine behov – enten det er natt- eller dagbrøyting, eller begge deler.`,
    included: [
      "Brøyting av parkeringsareal og kjøreveier",
      "Oppsamling og bortkjøring av snø ved behov",
      "Brøyting av inn- og utkjørsler",
      "Rydding av lasteramper og varelevering",
      "Garanti for responstid",
      "Dokumentasjon av utførte oppdrag",
    ],
    faqs: [
      {
        question: "Kan dere brøyte store parkeringsanlegg?",
        answer:
          "Ja, vi har utstyr og kapasitet for alt fra små bedriftsparkering til store kjøpesenter- og industriparkering.",
      },
      {
        question: "Hva skjer med snøen som brøytes?",
        answer:
          "Snøen kan enten samles i egnet depot på tomten eller kjøres bort av oss, avhengig av avtale og tilgjengelig plass.",
      },
      {
        question: "Tilbyr dere nattbrøyting?",
        answer:
          "Ja, vi tilbyr brøyting døgnet rundt. Mange bedrifter foretrekker nattbrøyting slik at parkeringen er klar til arbeidsstart.",
      },
    ],
    metaTitle:
      "Brøyting parkeringsplass Bergen | Vintertjenester Bergen av Plenklipperen",
    metaDescription:
      "Profesjonell brøyting av parkeringsplasser og store utearealer i Bergen. Rask respons, faste vinteravtaler. Ring 48 414 414.",
  },
  {
    slug: "salting",
    title: "Salting og strøing i Bergen",
    shortTitle: "Salting & strøing",
    icon: "Sprout",
    description:
      "Forebyggende og utbedrende salting og strøing av veier, gangveier og parkeringsplasser. Hindrer islegging og reduserer risikoen for fall og ulykker.",
    longDescription: `Is og glatte flater er en av de største farene om vinteren. Salting og strøing er den mest effektive måten å forebygge islegging og sikre trygge uteområder i Bergen.

Vi tilbyr både forebyggende salting (før frost eller snøfall) og utbedrende strøing (etter islegging). Vår moderne spredeutstyr sørger for jevn og effektiv behandling av alle typer overflater.

Strøing med sand eller grus gir umiddelbar friksjon, mens salting hindrer islegging i mange timer. Vi velger riktig metode basert på temperatur, type underlag og dine ønsker – alltid med tanke på miljøet.`,
    included: [
      "Forebyggende salting før frost og snøfall",
      "Strøing med salt, sand eller grus",
      "Behandling av gangveier og inngangspartier",
      "Salting av parkeringsplasser og kjøreveier",
      "Miljøvennlige alternativer tilgjengelig",
      "Kvittering og dokumentasjon",
    ],
    faqs: [
      {
        question: "Hva er forskjellen på salting og strøing?",
        answer:
          "Salting smelter is og hindrer ny islegging, mens strøing (med sand/grus) gir umiddelbar friksjon på glatte flater uten å smelte isen.",
      },
      {
        question: "Er salting skadelig for miljøet?",
        answer:
          "Tradisjonelt vegsalt kan påvirke vegetasjon og grunnvann. Vi kan tilby miljøvennlige alternativer og bruker alltid kun nødvendig mengde.",
      },
      {
        question: "Hvor ofte bør man salte/strø?",
        answer:
          "Det avhenger av temperatur og nedbør. Vi overvåker forholdene og utfører behandling etter behov, gjerne etter en fast avtale.",
      },
    ],
    metaTitle:
      "Salting og strøing Bergen | Vintertjenester Bergen av Plenklipperen",
    metaDescription:
      "Profesjonell salting og strøing i Bergen. Forebygg is og glatte flater på veier, gangveier og parkeringsplasser. Ring 48 414 414.",
  },
  {
    slug: "vinteravtaler",
    title: "Sesongbaserte vinteravtaler i Bergen",
    shortTitle: "Vinteravtaler",
    icon: "FileText",
    description:
      "Fast pris for hele vintersesongen. Ingen overraskelser – vi tar oss av alt fra første snøfall til våren er her.",
    longDescription: `En sesongbasert vinteravtale er den tryggeste og mest kostnadseffektive måten å håndtere vinterdriften på. Du betaler en fast pris for hele sesongen og slipper å tenke på snørydding, brøyting og salting.

Med vår vinteravtale overvåker vi værvarselet og sørger proaktivt for at ditt uteområde alltid er trygt og tilgjengelig. Du trenger aldri å ringe oss – vi er der før du merker det.

Avtalene kan tilpasses dine behov og inkludere de tjenestene du trenger: snørydding, brøyting, salting, strøing og mer. Vi dekker hele Bergen og omegn.`,
    included: [
      "Fast sesongpris – ingen overraskelser",
      "Proaktiv overvåking av værvarselet",
      "Snørydding, brøyting og strøing etter behov",
      "Prioritert behandling som fast kunde",
      "Månedlig rapport over utførte tjenester",
      "Direkte kontaktperson hos oss",
    ],
    faqs: [
      {
        question: "Hva koster en vinteravtale?",
        answer:
          "Prisen avhenger av areal, type tjenester og responstidskrav. Kontakt oss for et uforpliktende tilbud.",
      },
      {
        question: "Når starter og slutter vintersesongen?",
        answer:
          "Vi tilbyr avtaler fra oktober/november til mars/april, men kan tilpasse perioden etter ønske.",
      },
      {
        question: "Kan jeg endre avtalen underveis?",
        answer:
          "Ja, vi er fleksible og kan justere tjenestene etter behov i løpet av sesongen.",
      },
    ],
    metaTitle:
      "Vinteravtale Bergen | Vintertjenester Bergen av Plenklipperen",
    metaDescription:
      "Fast pris hele vintersesongen i Bergen. Slipper å tenke på snørydding og brøyting. Kontakt oss for uforpliktende tilbud. Ring 48 414 414.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
