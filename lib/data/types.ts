/**
 * The shapes the pages and components read. They were the Supabase rows; the data now comes from Renta's Online store
 * (lib/data/*), mapped onto the same shapes so the design reads them unchanged.
 */
export type VehicleCategory = "Economy" | "Standard" | "Premium" | "SUV" | "Microbus" | "Bus";

export type Vehicle = {
  id: string;
  name: string;
  slug: string;
  category: VehicleCategory;
  seats: number;
  engine_cc: number | null;
  model_year: number | null;
  transmission: string | null;
  fuel_type: string | null;
  colour: string | null;
  luggage_bags: number | null;
  show_in_hero: boolean;
  insurance: string | null;
  features: string[];
  rental_types: string[];
  description: string;
  images: string[];
  starting_price: number | null;
  price_label: string;
  is_active: boolean;
  sort_order: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string | null;
  image_url: string | null;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  author: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ClientType = "Embassy" | "International Organization" | "Corporate" | "Government";

export type Client = {
  id: string;
  name: string;
  type: ClientType;
  logo_url: string | null;
  website_url: string | null;
  is_active: boolean;
  sort_order: number;
  testimonial_quote: string | null;
  testimonial_author: string | null;
  testimonial_role: string | null;
  testimonial_published: boolean;
  created_at: string;
  updated_at: string;
};
