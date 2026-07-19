# Supabase Postgres Database Schema

This document explains the database structure and tables powering the Zaikedar Hyderabadi platform.

## Tables & Fields

### 1. `branches`
Stores operational restaurant branch data.
- `id` (UUID, Primary Key)
- `name` (TEXT)
- `city` (TEXT)
- `address` (TEXT)
- `phone` (TEXT)
- `map_link` (TEXT, Google Maps embeds)

### 2. `menu_items`
Stores the dishes available on the menu.
- `id` (UUID, Primary Key)
- `name` (TEXT)
- `category` (Biryani, Cold Coffee, Maggie, Fries, Combos, Other Items)
- `description` (TEXT)
- `price` (NUMERIC)
- `image_url` (TEXT)
- `is_veg` (BOOLEAN)
- `is_available` (BOOLEAN)

### 3. `reviews`
Core reputation engine table storing detailed sub-ratings and overall metrics.
- `id` (UUID, Primary Key)
- `customer_name` (TEXT)
- `branch_id` (UUID, FK references `branches.id`)
- `city` (TEXT)
- `product_category` (TEXT)
- `taste_rating` (INTEGER, 1-5)
- `staff_behaviour_rating` (INTEGER, 1-5)
- `hygiene_rating` (INTEGER, 1-5)
- `service_speed_rating` (INTEGER, 1-5)
- `ambience_rating` (INTEGER, 1-5)
- `packaging_rating` (INTEGER, 1-5)
- `value_for_money_rating` (INTEGER, 1-5)
- `overall_rating` (NUMERIC, calculated average)
- `review_text` (TEXT)
- `image_urls` (TEXT ARRAY, max 3)
- `status` (pending, approved, rejected)
- `featured` (BOOLEAN)

### 4. `franchise_inquiries`
Stores lead information for franchise applications.
- `id` (UUID, Primary Key)
- `name` (TEXT)
- `phone` (TEXT)
- `email` (TEXT)
- `city` (TEXT)
- `preferred_location` (TEXT)
- `investment_capacity` (TEXT)
- `status` (New, Contacted, Qualified, Closed)
