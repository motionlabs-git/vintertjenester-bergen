export interface Area {
  slug: string;
  name: string;
  description: string;
}

export const areas: Area[] = [
  {
    slug: "bergenhus",
    name: "Bergenhus",
    description: "sentrumsbydelen med Bryggen, Festningen og tette boligområder",
  },
  {
    slug: "fana",
    name: "Fana",
    description: "en av Bergens største bydeler med mange villastrøk og borettslag",
  },
  {
    slug: "ytrebygda",
    name: "Ytrebygda",
    description: "bydelen rundt Flesland og Kokstad med stor næringsvirksomhet",
  },
  {
    slug: "laksevag",
    name: "Laksevåg",
    description: "bydelen vest for Bergen sentrum med variert bebyggelse",
  },
  {
    slug: "arna",
    name: "Arna",
    description: "bydelen i Arnadalen med krevende vinterforhold",
  },
  {
    slug: "fyllingsdalen",
    name: "Fyllingsdalen",
    description: "en tett utbygd bydel med mange borettslag og parkeringsanlegg",
  },
  {
    slug: "asane",
    name: "Åsane",
    description: "Bergens nordligste bydel med stor næringspark og boligområder",
  },
  {
    slug: "arstad",
    name: "Årstad",
    description: "bydelen rundt Haukeland og Møhlenpris med studentboliger og borettslag",
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
