export type CategoryId = 'all' | 'uc' | 'royalpass';

export interface StoreInfo {
  name: string;
  tagline: string;
  phoneDisplay: string;
  whatsappIntl: string;
  workingHours: string;
  deliveryWindow: string;
}

export interface CategoryTab {
  id: CategoryId;
  label: string;
}

export interface UcPackage {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  title: string;
  ucAmount: number;
  bonusText: string;
  priceEgp: number;
  oldPriceEgp: number | null;
  highlightLabel: string | null;
  featured: boolean;
  image: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CatalogData {
  store: StoreInfo;
  categories: CategoryTab[];
  packages: UcPackage[];
  paymentMethods: PaymentMethod[];
  faqs: FaqItem[];
}
