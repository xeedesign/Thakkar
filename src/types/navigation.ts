export type PageSectionKey =
  | 'home'
  | 'about'
  | 'info-products'
  | 'brands'
  | 'certificates'
  | 'services'
  | 'clients'
  | 'enquiry'
  | 'new-customer'
  | 'prices'
  | 'order-online'
  | 'work-with-us'
  | 'contact'
  | 'feedback';

export interface HeroSlide {
  id: number;
  image: string;
  title: string;
  subtitle?: string;
}

export interface ProductServiceCard {
  key: PageSectionKey;
  title: string;
  icon: string;
  delayMs: number;
}

export interface ClientLogo {
  name: string;
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    image: '/images/home/main-banner/1/1.jpg',
    title: 'CEMENTING',
    subtitle: 'THE GROWTH OF NATION',
  },
  {
    id: 1,
    image: '/images/home/main-banner/1/2.jpg',
    title: 'Friendly Assistance',
  },
  {
    id: 2,
    image: '/images/home/main-banner/1/3.jpg',
    title: 'Experience is Everything',
  },
];

export const PRODUCT_SERVICE_CARDS: ProductServiceCard[] = [
  {
    key: 'info-products',
    title: 'Info On Our Products',
    icon: '/images/home/our-products-icons/info-icon.png',
    delayMs: 0,
  },
  {
    key: 'brands',
    title: 'Brands',
    icon: '/images/home/our-products-icons/brand.png',
    delayMs: 100,
  },
  {
    key: 'certificates',
    title: 'Products Test Certificate',
    icon: '/images/home/our-products-icons/certificate.png',
    delayMs: 200,
  },
  {
    key: 'new-customer',
    title: 'New Customer Code Opening Requirements/ Formats',
    icon: '/images/home/our-products-icons/new-opening.png',
    delayMs: 300,
  },
  {
    key: 'services',
    title: 'Services',
    icon: '/images/home/our-products-icons/services.png',
    delayMs: 400,
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'B.G. Shirke Construction Technology', image: '/images/home/home-client/shirke.png' },
  { name: 'J.M. Mhatre Infra', image: '/images/home/home-client/jm-mahtre.png' },
  { name: 'TPIL', image: '/images/home/home-client/tpil.png' },
  { name: 'J. Kumar Infraprojects', image: '/images/home/home-client/j-kumar.png' },
  { name: 'Regency Group', image: '/images/home/home-client/regency.png' },
  { name: 'Mohan Group', image: '/images/home/home-client/mohan.png' },
  { name: 'Tata Housing', image: '/images/home/home-client/tata-housing.png' },
  { name: 'Godrej Properties', image: '/images/home/home-client/godarej.png' },
  { name: 'Panvelkar Group', image: '/images/home/home-client/panvelkar.png' },
  { name: 'Patel RP Realty', image: '/images/home/home-client/patelrprealty.png' },
  { name: 'AO Realty', image: '/images/home/home-client/Ao-realty.png' },
];
