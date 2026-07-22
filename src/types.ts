export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  features: string[];
  image: string;
  specifications: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residencial' | 'Corporativo' | 'Condomínios' | 'Especial';
  subtitle: string;
  location: string;
  architect?: string;
  image: string;
  year: string;
  materials: string[];
  description: string;
  featured?: boolean;
}

export interface QuoteFormData {
  projectType: string;
  finishType: 'escovado' | 'polido' | 'negro_fosco' | 'dourado_pvd';
  approxMeters: number;
  environment: 'interno' | 'externo' | 'maritimo_piscina';
  hasGlass: boolean;
  name: string;
  phone: string;
  city: string;
  notes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  companyOrProject: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Acabamentos' | 'Soldas & Encaixes' | 'Vidro & Pinças' | 'Iluminação & Perfis';
  tag: string;
  image: string;
  inoxType: string; // e.g. 'AISI 316L Escovado'
  zoomDetail: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Materiais & Normas' | 'Orçamento & Prazos' | 'Instalação & Garantia';
}
