import { NavItem, Collection, Project } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Collections', href: '#collections' },
  { label: 'Signature', href: '#signature' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'kitchens',
    name: 'Kitchens',
    description: 'Where engineering meets silence. Handleless Gola systems, natural stone, and architectural integration.',
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2070&auto=format&fit=crop',
    features: ['Continuous Gola profiles', 'Travertine & Oak', 'Hidden technology']
  },
  {
    id: 'wardrobes',
    name: 'Wardrobes',
    description: 'Transparent elegance. Glass-fronted walk-in systems that transform storage into a showcase.',
    image: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?q=80&w=2000&auto=format&fit=crop',
    features: ['Integrated LED', 'Reflective glass', 'Leather inserts']
  },
  {
    id: 'living',
    name: 'Living',
    description: 'Seamless continuity. Wall systems and paneling that extend the kitchen\'s language to the living area.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop',
    features: ['Wall cladding', 'Floating units', 'Material continuity']
  }
];

export const SIGNATURE_FEATURES = [
  {
    title: 'The Invisible Line',
    description: 'Our continuous Gola profile eliminates visual noise, creating surfaces that feel uninterrupted and sculptural.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop'
  },
  {
    title: 'Tactile Materiality',
    description: 'We do not mimic. We use authentic materials—raw porcelain, brushed oak, and anodized aluminum—that age gracefully.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2064&auto=format&fit=crop'
  },
  {
    title: 'Light as Material',
    description: 'Lighting is not an accessory; it is a building block. Soft, glare-free LED integration shapes the volume of the room.',
    image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=1935&auto=format&fit=crop'
  }
];