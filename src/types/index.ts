export interface Service {
  id: number;
  title: string;
  description: string;
  features: string[];
}

export interface Accessory {
  id: number;
  title: string;
  image: string;
  category: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}
