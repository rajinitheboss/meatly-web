-- ============================================================
-- MEATLY — Complete Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. PROFILES (extends auth.users, phone-first auth)
-- ============================================================
CREATE TABLE profiles (
  id               UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  phone            VARCHAR(20) UNIQUE NOT NULL,
  full_name        VARCHAR(255),
  email            VARCHAR(255),
  avatar_url       TEXT,
  date_of_birth    DATE,
  referral_code    VARCHAR(20) UNIQUE,
  referred_by      UUID REFERENCES profiles(id) ON DELETE SET NULL,
  loyalty_points   INTEGER DEFAULT 0,
  is_admin         BOOLEAN DEFAULT FALSE,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 2. DELIVERY ADDRESSES
-- ============================================================
CREATE TABLE delivery_addresses (
  id             UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id        UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  label          VARCHAR(50) DEFAULT 'Home',
  full_name      VARCHAR(255) NOT NULL,
  phone          VARCHAR(20) NOT NULL,
  address_line1  TEXT NOT NULL,
  address_line2  TEXT,
  landmark       TEXT,
  city           VARCHAR(100) NOT NULL,
  state          VARCHAR(100) NOT NULL,
  pincode        VARCHAR(10) NOT NULL,
  is_default     BOOLEAN DEFAULT FALSE,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. SERVICEABLE PINCODES
-- ============================================================
CREATE TABLE serviceable_pincodes (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  pincode    VARCHAR(10) UNIQUE NOT NULL,
  city       VARCHAR(100),
  state      VARCHAR(100),
  zone_name  VARCHAR(100),
  is_active  BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 4. DELIVERY ZONES
-- ============================================================
CREATE TABLE delivery_zones (
  id                       UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name                     VARCHAR(100) NOT NULL,
  city                     VARCHAR(100),
  pincodes                 JSONB DEFAULT '[]',
  is_active                BOOLEAN DEFAULT TRUE,
  morning_slot_available   BOOLEAN DEFAULT TRUE,
  evening_slot_available   BOOLEAN DEFAULT TRUE,
  delivery_fee             DECIMAL(10,2) DEFAULT 0,
  min_order_free_delivery  DECIMAL(10,2) DEFAULT 1499,
  created_at               TIMESTAMPTZ DEFAULT NOW(),
  updated_at               TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 5. PRODUCT CATEGORIES
-- ============================================================
CREATE TABLE categories (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  image_url   TEXT,
  sort_order  INTEGER DEFAULT 0,
  is_active   BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- 6. PRODUCTS
-- ============================================================
CREATE TABLE products (
  id                    UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  category_id           UUID REFERENCES categories(id) ON DELETE SET NULL,
  name                  VARCHAR(255) NOT NULL,
  slug                  VARCHAR(255) UNIQUE NOT NULL,
  description           TEXT,
  cook_tips             TEXT,
  image_url             TEXT,
  images                JSONB DEFAULT '[]',
  protein_type          VARCHAR(50) NOT NULL CHECK (protein_type IN ('chicken', 'mutton', 'seafood')),
  cut_type              VARCHAR(100),
  is_cleaned            BOOLEAN DEFAULT TRUE,
  is_boneless           BOOLEAN DEFAULT FALSE,
  storage_instructions  TEXT,
  shelf_life_days       INTEGER,
  badges                JSONB DEFAULT '[]',
  is_active             BOOLEAN DEFAULT TRUE,
  is_featured           BOOLEAN DEFAULT FALSE,
  sort_order            INTEGER DEFAULT 0,
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 7. PRODUCT VARIANTS (weight / size / price)
-- ============================================================
CREATE TABLE product_variants (
  id             UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id     UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  name           VARCHAR(100) NOT NULL,      -- '500g', '1kg'
  weight_grams   INTEGER NOT NULL,
  price          DECIMAL(10,2) NOT NULL,
  compare_price  DECIMAL(10,2),
  sku            VARCHAR(100) UNIQUE,
  stock_quantity INTEGER DEFAULT 0,
  is_active      BOOLEAN DEFAULT TRUE,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 8. BOX TYPES
-- ============================================================
CREATE TABLE box_types (
  id             UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name           VARCHAR(100) NOT NULL,
  slug           VARCHAR(100) UNIQUE NOT NULL,
  description    TEXT,
  protein_types  JSONB DEFAULT '[]',  -- ['chicken'], ['mutton'], ['chicken','mutton','seafood']
  is_custom      BOOLEAN DEFAULT FALSE,
  image_url      TEXT,
  sort_order     INTEGER DEFAULT 0,
  is_active      BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- 9. SUBSCRIPTION PLANS
-- ============================================================
CREATE TABLE subscription_plans (
  id               UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name             VARCHAR(100) NOT NULL,
  box_type_id      UUID REFERENCES box_types(id) ON DELETE SET NULL,
  box_type_slug    VARCHAR(100),
  size             VARCHAR(20) NOT NULL CHECK (size IN ('small', 'medium', 'large')),
  serves           INTEGER NOT NULL,
  frequency        VARCHAR(20) NOT NULL CHECK (frequency IN ('weekly', 'biweekly', 'monthly')),
  base_price       DECIMAL(10,2) NOT NULL,
  discounted_price DECIMAL(10,2),
  description      TEXT,
  features         JSONB DEFAULT '[]',
  is_active        BOOLEAN DEFAULT TRUE,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 10. SUBSCRIPTIONS (user's active subscription)
-- ============================================================
CREATE TABLE subscriptions (
  id                    UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id               UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  plan_id               UUID REFERENCES subscription_plans(id) ON DELETE SET NULL,
  box_type_slug         VARCHAR(100) NOT NULL,
  size                  VARCHAR(20) NOT NULL,
  frequency             VARCHAR(20) NOT NULL,
  status                VARCHAR(20) DEFAULT 'active'
                          CHECK (status IN ('active', 'paused', 'cancelled', 'pending')),
  delivery_address_id   UUID REFERENCES delivery_addresses(id) ON DELETE SET NULL,
  delivery_slot         VARCHAR(20) DEFAULT 'morning'
                          CHECK (delivery_slot IN ('morning', 'evening')),
  next_delivery_date    DATE,
  payment_method        VARCHAR(50),
  razorpay_subscription_id VARCHAR(255),
  price                 DECIMAL(10,2) NOT NULL,
  started_at            TIMESTAMPTZ DEFAULT NOW(),
  paused_at             TIMESTAMPTZ,
  cancelled_at          TIMESTAMPTZ,
  pause_reason          TEXT,
  cancel_reason         TEXT,
  skip_next             BOOLEAN DEFAULT FALSE,
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 11. SUBSCRIPTION ITEMS (cuts in a custom box)
-- ============================================================
CREATE TABLE subscription_items (
  id                   UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  subscription_id      UUID REFERENCES subscriptions(id) ON DELETE CASCADE NOT NULL,
  product_variant_id   UUID REFERENCES product_variants(id) ON DELETE SET NULL,
  product_variant_key  VARCHAR(100),          -- local key when no DB variant
  product_name         VARCHAR(255),
  variant_name         VARCHAR(100),
  quantity             INTEGER DEFAULT 1,
  unit_price           DECIMAL(10,2),
  created_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 12. ORDERS
-- ============================================================
CREATE TABLE orders (
  id                 UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number       VARCHAR(30) UNIQUE NOT NULL,
  user_id            UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  subscription_id    UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
  status             VARCHAR(30) DEFAULT 'pending'
                       CHECK (status IN ('pending','confirmed','processing','dispatched','out_for_delivery','delivered','cancelled')),
  delivery_address   JSONB NOT NULL DEFAULT '{}',
  delivery_slot      VARCHAR(20) CHECK (delivery_slot IN ('morning', 'evening')),
  scheduled_date     DATE,
  delivered_at       TIMESTAMPTZ,
  subtotal           DECIMAL(10,2) DEFAULT 0,
  discount           DECIMAL(10,2) DEFAULT 0,
  delivery_fee       DECIMAL(10,2) DEFAULT 0,
  total              DECIMAL(10,2) NOT NULL,
  payment_status     VARCHAR(20) DEFAULT 'pending'
                       CHECK (payment_status IN ('pending','paid','failed','refunded')),
  payment_id         VARCHAR(255),
  razorpay_order_id  VARCHAR(255),
  notes              TEXT,
  tracking_url       TEXT,
  created_at         TIMESTAMPTZ DEFAULT NOW(),
  updated_at         TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 13. ORDER ITEMS
-- ============================================================
CREATE TABLE order_items (
  id                   UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id             UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id           UUID REFERENCES products(id) ON DELETE SET NULL,
  product_variant_id   UUID REFERENCES product_variants(id) ON DELETE SET NULL,
  product_name         VARCHAR(255) NOT NULL,
  variant_name         VARCHAR(100),
  quantity             INTEGER NOT NULL DEFAULT 1,
  unit_price           DECIMAL(10,2) NOT NULL,
  total_price          DECIMAL(10,2) NOT NULL,
  created_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 14. REFERRALS
-- ============================================================
CREATE TABLE referrals (
  id               UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  referrer_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
  referred_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status           VARCHAR(20) DEFAULT 'pending'
                     CHECK (status IN ('pending', 'completed', 'rewarded')),
  referrer_reward  INTEGER DEFAULT 200,
  referred_reward  INTEGER DEFAULT 100,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  completed_at     TIMESTAMPTZ,
  UNIQUE (referrer_id, referred_id)
);

-- ============================================================
-- 15. LOYALTY POINTS TRANSACTIONS
-- ============================================================
CREATE TABLE loyalty_transactions (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  points      INTEGER NOT NULL,
  type        VARCHAR(50) CHECK (type IN ('order_earned','referral_bonus','redeemed','welcome_bonus','manual_adjustment')),
  description TEXT,
  order_id    UUID REFERENCES orders(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 16. NOTIFICATIONS LOG
-- ============================================================
CREATE TABLE notifications (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type        VARCHAR(50),
  channel     VARCHAR(20) CHECK (channel IN ('whatsapp', 'sms', 'email', 'push')),
  title       VARCHAR(255),
  message     TEXT,
  status      VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  sent_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 17. INVENTORY LOGS
-- ============================================================
CREATE TABLE inventory_logs (
  id                   UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_variant_id   UUID REFERENCES product_variants(id) ON DELETE CASCADE,
  type                 VARCHAR(30) CHECK (type IN ('restock', 'sold', 'adjustment', 'expired', 'returned')),
  quantity_change      INTEGER NOT NULL,
  quantity_before      INTEGER,
  quantity_after       INTEGER,
  notes                TEXT,
  created_by           UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_profiles_phone ON profiles(phone);
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_subscription_id ON orders(subscription_id);
CREATE INDEX idx_loyalty_transactions_user_id ON loyalty_transactions(user_id);
CREATE INDEX idx_delivery_addresses_user_id ON delivery_addresses(user_id);
CREATE INDEX idx_products_protein_type ON products(protein_type);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_product_variants_product_id ON product_variants(product_id);
CREATE INDEX idx_serviceable_pincodes_pincode ON serviceable_pincodes(pincode);
CREATE INDEX idx_referrals_referrer_id ON referrals(referrer_id);

-- ============================================================
-- TRIGGERS — auto update updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- TRIGGER — sync loyalty_points on loyalty_transactions insert
-- ============================================================
CREATE OR REPLACE FUNCTION sync_loyalty_points()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE profiles
  SET loyalty_points = GREATEST(0, loyalty_points + NEW.points)
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_sync_loyalty_points
  AFTER INSERT ON loyalty_transactions
  FOR EACH ROW EXECUTE FUNCTION sync_loyalty_points();

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Read-only public tables (no RLS needed for SELECT, but we set permissive policies)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE box_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE serviceable_pincodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_zones ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- RLS POLICIES
-- ============================================================

-- PROFILES
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "New profile insert allowed" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- DELIVERY ADDRESSES
CREATE POLICY "Users manage own addresses" ON delivery_addresses
  FOR ALL USING (auth.uid() = user_id);

-- SUBSCRIPTIONS
CREATE POLICY "Users manage own subscriptions" ON subscriptions
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all subscriptions" ON subscriptions
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- SUBSCRIPTION ITEMS
CREATE POLICY "Users manage own subscription items" ON subscription_items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM subscriptions WHERE id = subscription_id AND user_id = auth.uid())
  );

-- ORDERS
CREATE POLICY "Users view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins manage all orders" ON orders
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- ORDER ITEMS
CREATE POLICY "Users view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders WHERE id = order_id AND user_id = auth.uid())
  );

CREATE POLICY "Users insert own order items" ON order_items
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM orders WHERE id = order_id AND user_id = auth.uid())
  );

-- LOYALTY TRANSACTIONS
CREATE POLICY "Users view own loyalty transactions" ON loyalty_transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert loyalty transactions" ON loyalty_transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- REFERRALS
CREATE POLICY "Users view own referrals" ON referrals
  FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);

CREATE POLICY "System inserts referrals" ON referrals
  FOR INSERT WITH CHECK (TRUE);

-- NOTIFICATIONS
CREATE POLICY "Users view own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

-- PUBLIC READ POLICIES (products, categories, etc.)
CREATE POLICY "Public read products" ON products
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Admins manage products" ON products
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

CREATE POLICY "Public read product_variants" ON product_variants
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read categories" ON categories
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read box_types" ON box_types
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read subscription_plans" ON subscription_plans
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read serviceable_pincodes" ON serviceable_pincodes
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read delivery_zones" ON delivery_zones
  FOR SELECT USING (TRUE);

-- ============================================================
-- SEED DATA
-- ============================================================

-- Categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Chicken', 'chicken', 'Fresh farm-raised chicken cuts', 1),
  ('Mutton', 'mutton', 'Premium goat and lamb cuts', 2),
  ('Seafood', 'seafood', 'Ocean-fresh fish and shellfish', 3);

-- Box Types
INSERT INTO box_types (name, slug, description, protein_types, is_custom, sort_order) VALUES
  ('Chicken Only Box', 'chicken-only', 'Premium chicken cuts curated for your family', '["chicken"]', FALSE, 1),
  ('Mutton Only Box', 'mutton-only', 'Tender mutton cuts for rich, flavourful dishes', '["mutton"]', FALSE, 2),
  ('Seafood Box', 'seafood-box', 'Ocean-fresh prawns, salmon & seer fish', '["seafood"]', FALSE, 3),
  ('Mixed Protein Box', 'mixed-protein', 'Best of everything — chicken, mutton & seafood', '["chicken","mutton","seafood"]', FALSE, 4),
  ('Build Your Own Box', 'custom-box', 'Handpick every cut — your box, your rules', '["chicken","mutton","seafood"]', TRUE, 5);

-- Subscription Plans (Small × 3 frequencies)
INSERT INTO subscription_plans (name, box_type_slug, size, serves, frequency, base_price) VALUES
  ('Starter Weekly', 'chicken-only', 'small', 2, 'weekly', 799),
  ('Starter Bi-Weekly', 'chicken-only', 'small', 2, 'biweekly', 1499),
  ('Starter Monthly', 'chicken-only', 'small', 2, 'monthly', 2799),
  ('Family Weekly', 'chicken-only', 'medium', 4, 'weekly', 1399),
  ('Family Bi-Weekly', 'chicken-only', 'medium', 4, 'biweekly', 2599),
  ('Family Monthly', 'chicken-only', 'medium', 4, 'monthly', 4899),
  ('Feast Weekly', 'chicken-only', 'large', 6, 'weekly', 1999),
  ('Feast Bi-Weekly', 'chicken-only', 'large', 6, 'biweekly', 3799),
  ('Feast Monthly', 'chicken-only', 'large', 6, 'monthly', 6999);

-- Serviceable Pincodes — Bangalore
INSERT INTO serviceable_pincodes (pincode, city, state, zone_name) VALUES
  ('560001', 'Bangalore', 'Karnataka', 'Bangalore Central'),
  ('560002', 'Bangalore', 'Karnataka', 'Bangalore Central'),
  ('560003', 'Bangalore', 'Karnataka', 'Bangalore Central'),
  ('560004', 'Bangalore', 'Karnataka', 'Bangalore Central'),
  ('560005', 'Bangalore', 'Karnataka', 'Bangalore Central'),
  ('560006', 'Bangalore', 'Karnataka', 'Bangalore North'),
  ('560007', 'Bangalore', 'Karnataka', 'Bangalore North'),
  ('560008', 'Bangalore', 'Karnataka', 'Bangalore North'),
  ('560034', 'Bangalore', 'Karnataka', 'Bangalore North'),
  ('560076', 'Bangalore', 'Karnataka', 'Bangalore North'),
  -- Mumbai
  ('400001', 'Mumbai', 'Maharashtra', 'Mumbai Central'),
  ('400002', 'Mumbai', 'Maharashtra', 'Mumbai Central'),
  ('400003', 'Mumbai', 'Maharashtra', 'Mumbai Central'),
  ('400016', 'Mumbai', 'Maharashtra', 'Mumbai Central'),
  ('400050', 'Mumbai', 'Maharashtra', 'Mumbai West'),
  ('400051', 'Mumbai', 'Maharashtra', 'Mumbai West'),
  ('400052', 'Mumbai', 'Maharashtra', 'Mumbai West'),
  ('400053', 'Mumbai', 'Maharashtra', 'Mumbai West'),
  ('400054', 'Mumbai', 'Maharashtra', 'Mumbai West'),
  ('400055', 'Mumbai', 'Maharashtra', 'Mumbai West'),
  -- Delhi
  ('110001', 'Delhi', 'Delhi', 'Delhi Central'),
  ('110003', 'Delhi', 'Delhi', 'Delhi Central'),
  ('110005', 'Delhi', 'Delhi', 'Delhi Central'),
  ('110006', 'Delhi', 'Delhi', 'Delhi Central'),
  ('110007', 'Delhi', 'Delhi', 'Delhi North'),
  ('110008', 'Delhi', 'Delhi', 'Delhi North'),
  ('110009', 'Delhi', 'Delhi', 'Delhi North'),
  ('110010', 'Delhi', 'Delhi', 'Delhi North'),
  ('110016', 'Delhi', 'Delhi', 'Delhi South'),
  ('110017', 'Delhi', 'Delhi', 'Delhi South'),
  -- Chennai
  ('600001', 'Chennai', 'Tamil Nadu', 'Chennai Central'),
  ('600002', 'Chennai', 'Tamil Nadu', 'Chennai Central'),
  ('600003', 'Chennai', 'Tamil Nadu', 'Chennai Central'),
  ('600004', 'Chennai', 'Tamil Nadu', 'Chennai Central'),
  ('600010', 'Chennai', 'Tamil Nadu', 'Chennai Central'),
  ('600018', 'Chennai', 'Tamil Nadu', 'Chennai West'),
  ('600020', 'Chennai', 'Tamil Nadu', 'Chennai West'),
  ('600041', 'Chennai', 'Tamil Nadu', 'Chennai South'),
  -- Hyderabad
  ('500001', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500002', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500003', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500004', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500005', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500006', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500008', 'Hyderabad', 'Telangana', 'Hyderabad Central'),
  ('500026', 'Hyderabad', 'Telangana', 'Hyderabad East'),
  ('500032', 'Hyderabad', 'Telangana', 'Hyderabad East');

-- Delivery Zones
INSERT INTO delivery_zones (name, city, pincodes, is_active, morning_slot_available, evening_slot_available, delivery_fee) VALUES
  ('Bangalore Central', 'Bangalore', '["560001","560002","560003","560004","560005"]', TRUE, TRUE, TRUE, 0),
  ('Bangalore North', 'Bangalore', '["560006","560007","560008","560034","560076"]', TRUE, TRUE, TRUE, 49),
  ('Mumbai Central', 'Mumbai', '["400001","400002","400003","400016"]', TRUE, TRUE, TRUE, 0),
  ('Mumbai West', 'Mumbai', '["400050","400051","400052","400053","400054","400055"]', TRUE, TRUE, TRUE, 49),
  ('Delhi Central', 'Delhi', '["110001","110003","110005","110006"]', TRUE, TRUE, FALSE, 49),
  ('Delhi NCR', 'Delhi', '["110007","110008","110009","110010","110016","110017"]', TRUE, FALSE, TRUE, 49),
  ('Chennai Central', 'Chennai', '["600001","600002","600003","600004","600010"]', TRUE, TRUE, TRUE, 0),
  ('Hyderabad Central', 'Hyderabad', '["500001","500002","500003","500004","500005","500006","500008"]', TRUE, TRUE, TRUE, 0);

-- Products — Chicken
INSERT INTO products (name, slug, description, cook_tips, protein_type, cut_type, is_boneless, badges, is_featured, sort_order)
VALUES
  ('Chicken Breast', 'chicken-breast', 'Lean, boneless chicken breast — perfect for grilling, pan-frying or butter chicken.', 'Marinate for 30 mins. Grill at high heat 5-6 min per side. Rest before slicing.', 'chicken', 'breast', TRUE, '["no-hormones","farm-to-fork"]', TRUE, 1),
  ('Chicken Thighs', 'chicken-thighs', 'Juicy bone-in thighs with rich flavour — ideal for curries and slow cooking.', 'Slow cook in curry or bake at 200°C for 35 mins for crispy skin.', 'chicken', 'thighs', FALSE, '["no-hormones","farm-to-fork"]', FALSE, 2),
  ('Chicken Drumsticks', 'chicken-drumsticks', 'Classic drumsticks, perfect for tandoor, BBQ or a hearty curry.', 'Score the skin before marinating. Grill or bake at 190°C for 30 mins.', 'chicken', 'drumsticks', FALSE, '["no-hormones"]', FALSE, 3),
  ('Chicken Wings', 'chicken-wings', 'Crispy, flavour-packed wings — your Friday night sorted.', 'Bake at 220°C for 40 mins flipping once, or air-fry at 200°C for 25 mins.', 'chicken', 'wings', FALSE, '["no-hormones"]', FALSE, 4),
  ('Boneless Chicken Cubes', 'chicken-cubes', 'Perfect chicken cubes for tikka, handi and grills.', 'Marinate overnight in yogurt and spices. Skewer and grill at high heat.', 'chicken', 'cubes', TRUE, '["no-hormones","hygienically-packed"]', FALSE, 5),
  ('Chicken Keema', 'chicken-keema', 'Freshly minced chicken — ready for keema curry, kebabs or pasta.', 'Cook on high heat breaking lumps. Add spices and cook till dry for best kebabs.', 'chicken', 'keema', TRUE, '["no-hormones","hygienically-packed"]', FALSE, 6),
  ('Whole Chicken', 'whole-chicken', 'Farm-fresh whole chicken, cleaned and ready to roast or pot-roast.', 'Rub with butter and spices. Roast at 200°C for 1 hour, basting every 20 mins.', 'chicken', 'whole', FALSE, '["no-hormones","farm-to-fork"]', FALSE, 7);

-- Products — Mutton
INSERT INTO products (name, slug, description, cook_tips, protein_type, cut_type, is_boneless, badges, is_featured, sort_order)
VALUES
  ('Mutton Leg Pieces', 'mutton-leg', 'Premium leg cuts with the perfect fat-to-meat ratio for rich curries.', 'Pressure cook for 3 whistles or slow cook for 1 hour for fall-off-the-bone tenderness.', 'mutton', 'leg', FALSE, '["farm-to-fork","no-hormones"]', TRUE, 1),
  ('Mutton Shoulder Cuts', 'mutton-shoulder', 'Well-marbled shoulder cuts — melt-in-your-mouth texture for biryanis.', 'Best for biryani and rogan josh. Marinate overnight for maximum flavour.', 'mutton', 'shoulder', FALSE, '["farm-to-fork"]', FALSE, 2),
  ('Mutton Chops', 'mutton-chops', 'Thick, juicy rib chops — the crown jewel of any barbecue.', 'Season generously. Grill 4-5 min per side on high heat. Rest 5 mins.', 'mutton', 'chops', FALSE, '["farm-to-fork","no-hormones"]', FALSE, 3),
  ('Mutton Ribs', 'mutton-ribs', 'Meaty ribs perfect for slow braises and smoky BBQs.', 'Low and slow is the key — braise in spiced stock for 2 hours.', 'mutton', 'ribs', FALSE, '["farm-to-fork"]', FALSE, 4),
  ('Boneless Mutton Cubes', 'mutton-cubes', 'Tender boneless mutton for curries, stews and kebabs.', 'Brown well before adding liquid. Always rest after cooking.', 'mutton', 'cubes', TRUE, '["no-hormones","hygienically-packed"]', FALSE, 5),
  ('Mutton Keema', 'mutton-keema', 'Freshly ground mutton — rich, aromatic and ready to transform any dish.', 'Cook on medium heat with whole spices first, add keema and brown well.', 'mutton', 'keema', TRUE, '["hygienically-packed"]', FALSE, 6);

-- Products — Seafood
INSERT INTO products (name, slug, description, cook_tips, protein_type, cut_type, is_boneless, badges, is_featured, sort_order)
VALUES
  ('Tiger Prawns (Cleaned)', 'tiger-prawns-cleaned', 'Deveined, shell-removed tiger prawns — restaurant quality at home.', 'Cook quickly — 2-3 min per side max. Overcooking makes them rubbery.', 'seafood', 'prawns', TRUE, '["cold-chain","hygienically-packed"]', TRUE, 1),
  ('Tiger Prawns (Shell-on)', 'tiger-prawns-shell', 'Shell-on tiger prawns for maximum flavour in grills and curries.', 'Grill with shell on for best flavour. Score along back before cooking.', 'seafood', 'prawns', FALSE, '["cold-chain"]', FALSE, 2),
  ('Atlantic Salmon Fillet', 'salmon-fillet', 'Norwegian Atlantic salmon fillets — rich in Omega-3, perfectly portioned.', 'Pan-sear skin-side down for 4 min, flip and cook 2 more min. Finish with butter.', 'seafood', 'fillet', TRUE, '["cold-chain","no-hormones"]', TRUE, 3),
  ('Surmai (Seer Fish) Steaks', 'surmai-steaks', 'King fish steaks — firm, meaty and perfect for coastal curries.', 'Marinate in turmeric & salt for 15 min. Shallow fry or make a Goan curry.', 'seafood', 'steaks', FALSE, '["cold-chain","farm-to-fork"]', FALSE, 4),
  ('Surmai Fillet', 'surmai-fillet', 'Boneless surmai fillets — clean, meaty and ready to cook.', 'Steam, bake or pan-fry. Pairs beautifully with coconut-based curries.', 'seafood', 'fillet', TRUE, '["cold-chain","farm-to-fork"]', FALSE, 5);

-- ============================================================
-- USEFUL VIEWS
-- ============================================================

-- Active subscriptions with user info
CREATE OR REPLACE VIEW active_subscriptions_view AS
SELECT
  s.*,
  p.phone AS user_phone,
  p.full_name AS user_name,
  p.email AS user_email
FROM subscriptions s
JOIN profiles p ON p.id = s.user_id
WHERE s.status = 'active';

-- Orders with user info
CREATE OR REPLACE VIEW orders_detail_view AS
SELECT
  o.*,
  p.phone AS user_phone,
  p.full_name AS user_name
FROM orders o
JOIN profiles p ON p.id = o.user_id;

-- ============================================================
-- FUNCTIONS
-- ============================================================

-- Check if a pincode is serviceable
CREATE OR REPLACE FUNCTION is_pincode_serviceable(p_pincode TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM serviceable_pincodes
    WHERE pincode = p_pincode AND is_active = TRUE
  );
END;
$$ LANGUAGE plpgsql;

-- Get user loyalty balance
CREATE OR REPLACE FUNCTION get_loyalty_balance(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
  v_balance INTEGER;
BEGIN
  SELECT COALESCE(SUM(points), 0) INTO v_balance
  FROM loyalty_transactions
  WHERE user_id = p_user_id;
  RETURN GREATEST(0, v_balance);
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- END OF SCHEMA
-- ============================================================
