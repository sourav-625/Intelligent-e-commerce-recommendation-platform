export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  brand?: string;
  category?: string;
  tags?: string[];
  thumbnail?: string;
  images?: string[];
  shippingInformation?: string;
  warrantyInformation?: string;
  availabilityStatus?: string;
  returnPolicy?: string;
  reviews?: Array<{
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }>;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
