-- Database DDL for Zaikedar Hyderabadi

-- 1. Branches Table
CREATE TABLE IF NOT EXISTS public.branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    address TEXT NOT NULL,
    phone TEXT NOT NULL,
    map_link TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Menu Items Table
CREATE TABLE IF NOT EXISTS public.menu_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Biryani', 'Cold Coffee', 'Maggie', 'Fries', 'Combos', 'Other Items')),
    description TEXT,
    price NUMERIC NOT NULL,
    image_url TEXT,
    is_veg BOOLEAN DEFAULT true,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Gallery Images Table
CREATE TABLE IF NOT EXISTS public.gallery_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_url TEXT NOT NULL,
    tag TEXT NOT NULL CHECK (tag IN ('Ambience', 'Food', 'Events', 'Branches')),
    caption TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Offers Table
CREATE TABLE IF NOT EXISTS public.offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    quote TEXT NOT NULL,
    image_url TEXT,
    designation TEXT DEFAULT 'Loyal Customer',
    rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Reviews Table (incorporates overall rating and sub-ratings)
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    city TEXT NOT NULL,
    product_category TEXT NOT NULL,
    taste_rating INTEGER NOT NULL CHECK (taste_rating >= 1 AND taste_rating <= 5),
    staff_behaviour_rating INTEGER NOT NULL CHECK (staff_behaviour_rating >= 1 AND staff_behaviour_rating <= 5),
    hygiene_rating INTEGER NOT NULL CHECK (hygiene_rating >= 1 AND hygiene_rating <= 5),
    service_speed_rating INTEGER NOT NULL CHECK (service_speed_rating >= 1 AND service_speed_rating <= 5),
    ambience_rating INTEGER NOT NULL CHECK (ambience_rating >= 1 AND ambience_rating <= 5),
    packaging_rating INTEGER NOT NULL CHECK (packaging_rating >= 1 AND packaging_rating <= 5),
    value_for_money_rating INTEGER NOT NULL CHECK (value_for_money_rating >= 1 AND value_for_money_rating <= 5),
    overall_rating NUMERIC NOT NULL,
    review_text TEXT,
    image_urls TEXT[], -- Array of up to 3 image URLs
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Franchise Inquiries Table
CREATE TABLE IF NOT EXISTS public.franchise_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT NOT NULL,
    preferred_location TEXT,
    investment_capacity TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Qualified', 'Closed')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. Contact Inquiries Table
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Resolved')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 9. Site Settings Table (Content Management)
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- INSERT SAMPLE DATA

-- Branches
INSERT INTO public.branches (name, city, address, phone, map_link) VALUES 
('Banjara Hills Royal', 'Hyderabad', '12, Royal Plaza, Banjara Hills, Hyderabad, 500034', '+91 99999 99999', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0396001099684!2d78.44183861530965!3d17.410313988065094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97475f5b5f25%3A0xd64fae1ff26543b5!2sBanjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1658145238201!5m2!1sen!2sin'),
('Gachibowli Express', 'Hyderabad', 'Shop 4, IT Corridor Main Road, Gachibowli, Hyderabad, 500032', '+91 99999 88888', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7413697967916!2d78.34440861530985!3d17.424227388057276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f27effffff%3A0x6337af7a1db39cf4!2sGachibowli%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1658145290920!5m2!1sen!2sin');

-- Menu Items
INSERT INTO public.menu_items (name, category, description, price, image_url, is_veg, is_available) VALUES
('Nizami Dum Biryani (Chicken)', 'Biryani', 'Traditional long grain basmati rice layered with premium chicken cooked under dum with Nizami spices.', 299, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop', false, true),
('Royal Mutton Dum Biryani', 'Biryani', 'A heritage recipe featuring tender mutton marinated in yogurt and spices, slow-cooked in dum style.', 399, 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop', false, true),
('Zaikedar Veg Dum Biryani', 'Biryani', 'A rich combination of aromatic basmati rice and fresh garden vegetables slow cooked with traditional herbs.', 249, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop', true, true),
('Classic Cold Coffee', 'Cold Coffee', 'Rich, creamy and perfectly brewed house espresso blended with chilled milk and premium vanilla cream.', 149, 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop', true, true),
('Cheese Masala Maggie', 'Maggie', 'Everyone''s favorite comfort noodles tossed with butter, special house spices, and a layer of molten cheddar.', 119, 'https://images.unsplash.com/photo-1612927601601-6638404737ce?q=80&w=800&auto=format&fit=crop', true, true),
('Peri Peri Masala Fries', 'Fries', 'Crispy golden potato fries seasoned with a spicy and tangy house peri peri spice mix.', 129, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop', true, true),
('Royal Biryani Combo', 'Combos', 'Chicken Dum Biryani + Cold Coffee + Peri Peri Fries. The ultimate royal feast.', 499, 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop', false, true);

-- Gallery
INSERT INTO public.gallery_images (image_url, tag, caption) VALUES
('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop', 'Ambience', 'Royal interiors of Banjara Hills branch'),
('https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop', 'Food', 'Signature Nizami Chicken Dum Biryani'),
('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop', 'Ambience', 'Cosy dining spaces under soft chandelier light'),
('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop', 'Food', 'Special Combos and Appetizers');

-- Offers
INSERT INTO public.offers (title, description, image_url, start_date, end_date, is_active) VALUES
('Flat 15% OFF on First WhatsApp Order', 'Use coupon ZAIKEDAR15 on your first order placed via WhatsApp.', 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop', now(), now() + interval '30 days', true),
('Royal Happy Hours combo', 'Get a free Cold Coffee with any Large Mutton Dum Biryani from 3 PM to 6 PM (Mon-Fri).', 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop', now(), now() + interval '90 days', true);

-- Testimonials (Admin-curated)
INSERT INTO public.testimonials (customer_name, quote, designation, rating) VALUES
('Farhan Akhtar', 'The mutton biryani here is truly nizami. The meat falls off the bone and the spices are perfectly balanced. Five stars!', 'Local Guide', 5),
('Ayesha Khan', 'Zaikedar Cold Coffee is an absolute game-changer. Coupled with Cheese Maggie, it''s my favorite weekend evening order!', 'Food Vlogger', 5);

-- Site Settings Default
INSERT INTO public.site_settings (key, value) VALUES
('homepage', '{"hero_headline": "Zaikedar Hyderabadi — Asli Zaika, Royal Andaaz", "hero_subheadline": "Experience the legendary, slow-cooked royal dum biryanis and modern comfort classics crafted to perfection.", "about_teaser_story": "Our legacy is built on the sands of time and the rich kitchens of the Nizams. We slow-cook our biryanis with selected hand-pounded spices to lock in the authentic flavors that Hyderabadi cuisine is world-famous for. Every meal is a tribute to royal hospitality.", "contact_email": "info@zaikedarhyderabadi.com", "contact_phone": "+91 99999 99999"}');
