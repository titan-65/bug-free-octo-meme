export type Category = "Cakes" | "Cupcakes" | "Pastries";

export interface Cake {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  tags: string[];
  featured?: boolean;
  note?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface OrderDraft {
  name: string;
  email: string;
  phone: string;
  pickupDate: string;
  notes: string;
}

export interface PlacedOrder {
  id: string;
  items: CartItem[];
  total: number;
  customer: OrderDraft;
  pickupDate: string;
}
