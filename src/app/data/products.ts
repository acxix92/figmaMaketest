export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  features: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "red-light-panel",
    name: "Red Light Therapy Panel Pro",
    category: "Light Therapy",
    price: 899,
    image: "https://images.unsplash.com/photo-1710056618331-6c384da680a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBsaWdodCUyMHRoZXJhcHklMjBwYW5lbHxlbnwxfHx8fDE3NzI1MTIzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Professional-grade red light therapy panel with 660nm and 850nm wavelengths for optimal cellular rejuvenation.",
    features: [
      "Dual wavelength therapy (660nm + 850nm)",
      "High irradiance output",
      "Timer function with auto-shutoff",
      "Wall-mountable or stand-alone",
      "FDA-approved LEDs"
    ],
    inStock: true
  },
  {
    id: "cold-plunge",
    name: "CryoFlow Cold Plunge",
    category: "Recovery",
    price: 4999,
    image: "https://images.unsplash.com/photo-1663462988150-8d21df3a503b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xkJTIwcGx1bmdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NzI1MTIzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Advanced cold plunge system with precise temperature control for inflammation reduction and mental clarity.",
    features: [
      "Temperature range: 39-55°F",
      "Ozone water purification",
      "App-controlled settings",
      "Energy-efficient cooling",
      "Premium insulation"
    ],
    inStock: true
  },
  {
    id: "neuro-wearable",
    name: "NeuralSync Pro Headband",
    category: "Wearables",
    price: 349,
    image: "https://images.unsplash.com/photo-1737061497522-f96e0881934a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9oYWNraW5nJTIwd2VhcmFibGUlMjBkZXZpY2V8ZW58MXx8fHwxNzcyNTEyMzAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "EEG-powered meditation and focus enhancement device with real-time brainwave monitoring.",
    features: [
      "Real-time EEG feedback",
      "Guided meditation sessions",
      "Sleep tracking",
      "Focus enhancement modes",
      "Bluetooth connectivity"
    ],
    inStock: true
  },
  {
    id: "infrared-sauna",
    name: "InfraPure Portable Sauna",
    category: "Heat Therapy",
    price: 1299,
    image: "https://images.unsplash.com/photo-1572168400468-62e1b3209d7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmZyYXJlZCUyMHNhdW5hfGVufDF8fHx8MTc3MjUxMjMwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Portable infrared sauna for detoxification and cardiovascular health in the comfort of your home.",
    features: [
      "Full-spectrum infrared",
      "Portable design",
      "Low EMF carbon panels",
      "Temperature up to 150°F",
      "Easy setup and storage"
    ],
    inStock: true
  },
  {
    id: "meditation-headband",
    name: "MindFlow Meditation System",
    category: "Brain Enhancement",
    price: 299,
    image: "https://images.unsplash.com/photo-1693123983542-3af9b291efc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwaGVhZGJhbmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjUxMjMwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Advanced meditation headband with biofeedback and guided sessions for deep relaxation.",
    features: [
      "7 meditation modes",
      "Heart rate variability tracking",
      "Stress level monitoring",
      "Progressive training programs",
      "Companion mobile app"
    ],
    inStock: true
  },
  {
    id: "neurostim-device",
    name: "CogniBoost Neurostimulator",
    category: "Brain Enhancement",
    price: 599,
    image: "https://images.unsplash.com/photo-1611768308951-613a59211155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyb3N0aW11bGF0aW9uJTIwZGV2aWNlfGVufDF8fHx8MTc3MjUxMjMwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "tDCS neurostimulation device for enhanced cognitive function, focus, and learning capacity.",
    features: [
      "Multiple preset programs",
      "Safe low-intensity current",
      "Adjustable intensity levels",
      "Session tracking",
      "Clinical-grade electrodes"
    ],
    inStock: false
  }
];

export const categories = [
  "All Products",
  "Light Therapy",
  "Recovery",
  "Wearables",
  "Heat Therapy",
  "Brain Enhancement"
];
