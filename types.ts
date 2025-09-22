// FIX: Import React to provide types for React.FC and React.SVGProps.
import React from 'react';

export interface SubService {
  id: string;
  title: string;
  description: string;
  details: string[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  hero: {
    title: string;
    subtitle: string;
    image: string;
  };
  problems: string[];
  solutions: string[];
  faq: { question: string; answer: string }[];
  subServices?: SubService[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  result: string;
}

export interface Lawyer {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
}

export interface Differentiator {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}