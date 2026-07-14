export interface BusinessHoursRow {
  days: string;
  hours: string;
}

export interface BusinessAddress {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  reference?: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  foundedYear: number;
  yearsOfExperience: number;
  phoneDisplay: string;
  whatsappNumber: string;
  address: BusinessAddress;
  hours: BusinessHoursRow[];
  social: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  mapEmbedSrc: string;
  mapDirectionsUrl: string;
}

export interface Differentiator {
  slug: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  page?: "home" | "piscinas" | "spas" | "produtos" | "geral";
}
