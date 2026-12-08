export interface RobotProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  stockCount: number;
  isPreOrder?: boolean;
  badge?: string;
  rating: number;
  reviewCount: number;
  image: string;
  additionalImages?: string[];
  category: 'AI Companion' | 'Emotion & Desk Pet' | 'Productivity & Focus' | 'Duo Set';
  features: string[];
  description: string;
  technicalSpecs: {
    display: string;
    battery: string;
    sensors: string[];
    connectivity: string;
    dimensions: string;
    weight: string;
    materials: string;
  };
  inTheBox: string[];
}

export interface CartItem {
  product: RobotProduct;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface CustomerOrder {
  orderNumber: string;
  createdAt: string;
  status: 'Pending Confirmation' | 'Processing' | 'Shipped' | 'Delivered';
  customer: {
    fullName: string;
    phone: string;
    deliveryAddress: string;
    email?: string;
    orderNotes?: string;
  };
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: 'Cash on Delivery' | 'Mobile Banking (bKash/Nagad/Rocket)' | 'Bank Transfer';
  whatsappQueryUrl: string;
}

export interface OrderInput {
  fullName: string;
  phone: string;
  deliveryAddress: string;
  email?: string;
  orderNotes?: string;
  paymentMethod: 'Cash on Delivery' | 'Mobile Banking (bKash/Nagad/Rocket)' | 'Bank Transfer';
  items: {
    productId: string;
    quantity: number;
  }[];
  honeypot?: string; // Anti-spam field
}

// ---- Backend API (zumi-backend) ----

export interface ApiPagination {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  pagination?: ApiPagination;
  data: T;
}

/** Product as returned by GET /product/get-all */
export interface ApiProduct {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  stockCount: number;
  isPreOrder?: boolean;
  badge?: string;
  image: string[];
  category?: string;
  rating?: number;
  reviewCount?: number;
  features: string[];
  technicalSpecs: RobotProduct['technicalSpecs'];
  inTheBox: string[];
  createdAt: string;
  updatedAt: string;
}

/** Body for POST /order/create */
export interface CreateOrderRequest {
  customer: {
    fullName: string;
    phone: string;
    deliveryAddress: string;
    email?: string;
    orderNotes?: string;
  };
  items: { product: string; quantity: number }[];
  paymentMethod: CustomerOrder['paymentMethod'];
  shippingFee: number;
}

/** Order as returned by the backend. Only the fields the UI relies on are typed. */
export interface ApiOrder {
  _id: string;
  orderNumber?: string;
  [key: string]: unknown;
}

/** Feature as returned by GET /features/get-all */
export interface ApiFeature {
  _id: string;
  icon: string;
  title: string;
  des: string;
  createdAt: string;
  updatedAt: string;
}

/** Body for POST /contact-us/create */
export interface CreateContactRequest {
  name: string;
  phone: string;
  email?: string;
  message: string;
}

/** Policy as returned by GET /policy/get/:type */
export type PolicyType = 'terms-and-conditions' | 'privacy-policy' | 'return-policy';

export interface ApiPolicy {
  _id: string;
  type: PolicyType;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
