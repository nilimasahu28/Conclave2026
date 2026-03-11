export interface ProductRow {
  id: string;
  skuCode: string;
  productName: string;
  imageUrl: string | null;
  createdAt: string;
}

export interface OrderItemInput {
  productId: string;
  interested: boolean;
  quantity: number | null;
}

export interface OrderFormData {
  businessName: string;
  ownerName: string;
  phone: string;
  city: string;
  items: OrderItemInput[];
}

export interface CityStats {
  city: string;
  orderCount: number;
}

export interface ProductStats {
  productId: string;
  productName: string;
  skuCode: string;
  interestedCount: number;
  totalQuantity: number;
}

export interface DealerEntry {
  id: string;
  businessName: string;
  ownerName: string;
  phone: string;
  city: string;
  createdAt: string;
  itemCount: number;
}

export interface AnalyticsData {
  totalOrders: number;
  totalDealers: number;
  totalUnits: number;
  cityStats: CityStats[];
  productStats: ProductStats[];
  dealers: DealerEntry[];
}
