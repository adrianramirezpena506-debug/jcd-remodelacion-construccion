export type MediaSource = "jcd" | "reference";

export interface MediaAsset {
  src: string;
  alt: string;
  source: MediaSource;
  sourceUrl: string;
}

export interface BusinessInfo {
  name: string;
  location: string;
  phone: string;
  phoneDisplay: string;
  facebook: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  includes: string[];
  image: MediaAsset;
  icon: "hammer" | "tree" | "layers" | "zap" | "droplets" | "home" | "panels" | "bricks" | "ruler" | "flame";
}

export interface Project {
  title: string;
  category: string;
  description: string;
  image: MediaAsset;
}

export interface QuoteFormData {
  name: string;
  whatsapp: string;
  location: string;
  service: string;
  propertyType: string;
  description: string;
}
