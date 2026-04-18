export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number | null;
  description: string;
  emoji: string;
  bgColor: string;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[] | null;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Sudadera Oversize Urban',
    category: 'Ropa',
    price: 89900,
    originalPrice: 129900,
    description:
      'Sudadera de algodón premium con corte oversize. Perfecta para el día a día, combina comodidad y estilo urbano. Fabricada con materiales sostenibles y tintes ecológicos certificados. Tejido 320 g/m² de larga duración.',
    emoji: '👕',
    bgColor: '#E8D5C4',
    rating: 4.7,
    reviews: 234,
    colors: ['Beige', 'Negro', 'Verde oliva'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 2,
    name: 'Zapatillas Trail Runner Pro',
    category: 'Calzado',
    price: 199900,
    originalPrice: 249900,
    description:
      'Zapatillas de alto rendimiento para trail running. Suela de goma antideslizante con tecnología de absorción de impacto en cada zancada. Diseño ergonómico para máxima comodidad en terrenos difíciles.',
    emoji: '👟',
    bgColor: '#C8D8E8',
    rating: 4.9,
    reviews: 512,
    colors: ['Azul / Blanco', 'Negro / Rojo', 'Gris / Lima'],
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
  },
  {
    id: 3,
    name: 'Mochila Minimal 20L',
    category: 'Accesorios',
    price: 149900,
    originalPrice: null,
    description:
      'Mochila minimalista de 20 litros con compartimentos organizados para cada necesidad. Material 100 % resistente al agua, correas acolchadas ergonómicas y compartimento acolchado para laptop de hasta 15 pulgadas.',
    emoji: '🎒',
    bgColor: '#D4E8D4',
    rating: 4.5,
    reviews: 89,
    colors: ['Verde oliva', 'Negro', 'Mostaza'],
    sizes: null,
  },
  {
    id: 4,
    name: 'Gorra Five-Panel Cap',
    category: 'Accesorios',
    price: 49900,
    originalPrice: null,
    description:
      'Gorra de cinco paneles en lona de algodón lavado. Ajuste trasero tipo strapback que se adapta a cualquier cabeza. Bordado en bajo relieve en el panel frontal. Visera plana pre-curvada.',
    emoji: '🧢',
    bgColor: '#E8E0D0',
    rating: 4.3,
    reviews: 67,
    colors: ['Crudo', 'Negro', 'Terracota'],
    sizes: null,
  },
  {
    id: 5,
    name: 'Pantalón Cargo Utility',
    category: 'Ropa',
    price: 119900,
    originalPrice: 159900,
    description:
      'Pantalón cargo con 6 bolsillos de alta utilidad. Tela técnica ripstop ultraligera con tratamiento DWR repelente al agua. Corte relajado con cintura elástica y cordón interior ajustable.',
    emoji: '👖',
    bgColor: '#D8DCC8',
    rating: 4.6,
    reviews: 143,
    colors: ['Oliva', 'Negro', 'Caqui'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 6,
    name: 'Botella Termo 500 ml',
    category: 'Accesorios',
    price: 69900,
    originalPrice: null,
    description:
      'Botella de acero inoxidable con doble pared al vacío. Mantiene las bebidas frías 24 h y calientes 12 h. Boca ancha para facilitar el llenado y la limpieza. Sin BPA, libre de plásticos nocivos.',
    emoji: '🫙',
    bgColor: '#D0E4EC',
    rating: 4.8,
    reviews: 320,
    colors: ['Plata', 'Negro mate', 'Bosque'],
    sizes: null,
  },
];

export default products;
