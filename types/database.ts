export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      categories: {
        Row:    { id: string; name: string; slug: string; created_at: string };
        Insert: { id?: string; name: string; slug: string; created_at?: string };
        Update: { id?: string; name?: string; slug?: string };
      };
      products: {
        Row: {
          id: string; name: string; slug: string; description: string | null;
          price: number; power_watts: number | null; image_url: string | null;
          category_id: string | null; in_stock: boolean; featured: boolean;
          created_at: string; updated_at: string;
        };
        Insert: {
          id?: string; name: string; slug: string; description?: string | null;
          price: number; power_watts?: number | null; image_url?: string | null;
          category_id?: string | null; in_stock?: boolean; featured?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
      };
      testimonials: {
        Row: {
          id: string; author: string; location: string | null;
          content: string; rating: number; published: boolean; created_at: string;
        };
        Insert: {
          id?: string; author: string; location?: string | null;
          content: string; rating?: number; published?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["testimonials"]["Insert"]>;
      };
      contact_requests: {
        Row: {
          id: string; name: string; email: string; phone: string | null;
          subject: string | null; message: string; status: string; created_at: string;
        };
        Insert: {
          id?: string; name: string; email: string; phone?: string | null;
          subject?: string | null; message: string; status?: string;
        };
        Update: { status?: string };
      };
      faq: {
        Row: {
          id: string; question: string; answer: string; position: number; created_at: string;
        };
        Insert: { id?: string; question: string; answer: string; position?: number };
        Update: Partial<Database["public"]["Tables"]["faq"]["Insert"]>;
      };
    };
  };
}

// Shorthand types
export type Product       = Database["public"]["Tables"]["products"]["Row"];
export type Category      = Database["public"]["Tables"]["categories"]["Row"];
export type Testimonial   = Database["public"]["Tables"]["testimonials"]["Row"];
export type ContactRequest = Database["public"]["Tables"]["contact_requests"]["Row"];
export type FaqItem       = Database["public"]["Tables"]["faq"]["Row"];
