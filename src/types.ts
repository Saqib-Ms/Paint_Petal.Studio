export type ProductCategory = 'all' | 'magnets' | 'keychains' | 'paintings' | 'frames' | 'gifts';

export interface Product {
  id: string;
  title: string;
  category: 'magnets' | 'keychains' | 'paintings' | 'frames' | 'gifts';
  price: number;
  description: string;
  image: string;
  dimensions: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  rating: number;
  reviewsCount: number;
  customizable: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  customText?: string;
  selectedShape?: string;
  customNotes?: string;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  pincode: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Order Received' | 'Hand-painting in Progress' | 'Varnish & Curing' | 'Ready for Dispatch' | 'Delivered';
  whatsappConfirmed: boolean;
  notes?: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  date: string;
  productTitle: string;
  comment: string;
  avatar: string;
  location: string;
}

