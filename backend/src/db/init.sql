-- HelpFit Database Schema

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  surname       VARCHAR(100) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  phone         VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  category   VARCHAR(100) NOT NULL,
  size       VARCHAR(50),
  gender     VARCHAR(50),
  season     VARCHAR(50),
  image_url  TEXT,
  donor_id   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cart_items (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id),
  surname     VARCHAR(100) NOT NULL,
  name        VARCHAR(100) NOT NULL,
  patronymic  VARCHAR(100),
  phone       VARCHAR(20) NOT NULL,
  city        VARCHAR(100) NOT NULL,
  branch      VARCHAR(255) NOT NULL,
  status      VARCHAR(50) DEFAULT 'В дорозі',
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id)
);

-- Seed products (no donor)
INSERT INTO products (name, category, size, gender, season, image_url) VALUES
  ('Зимова куртка',   'Верхній одяг', 'Розмір M',   'Жіноча',   'Зима',      'https://images.unsplash.com/photo-1548536761-0b55bb6c8b3c?w=320&h=400&fit=crop'),
  ('Светр вовняний',  'Повсякденний', 'Розмір L',   'Чоловіча', 'Зима',      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=320&h=400&fit=crop'),
  ('Чоботи',          'Взуття',       'Розмір 42',  'Чоловіча', 'Зима',      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=320&h=400&fit=crop'),
  ('Дитяча куртка',   'Дитячий одяг', 'Розмір 110', 'Хлопцям',  'Осінь',     'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=320&h=400&fit=crop'),
  ('Плаття',          'Повсякденний', 'Розмір XS',  'Жіноча',   'Літо',      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=320&h=400&fit=crop'),
  ('Сорочка',         'Повсякденний', 'Розмір M',   'Чоловіча', 'Весна',     'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=320&h=400&fit=crop'),
  ('Куртка осіння',   'Верхній одяг', 'Розмір M',   'Жіноча',   'Осінь',     'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=320&h=400&fit=crop'),
  ('Пальто',          'Верхній одяг', 'Розмір S',   'Жіноча',   'Демісезон', 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=320&h=400&fit=crop'),
  ('Кросівки',        'Взуття',       'Розмір 38',  'Жіноча',   'Весна',     'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=320&h=400&fit=crop'),
  ('Джинси',          'Повсякденний', 'Розмір M',   'Жіноча',   'Демісезон', 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=320&h=400&fit=crop'),
  ('Дитячий светр',   'Дитячий одяг', 'Розмір 122', 'Дівчатам', 'Осінь',     'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=320&h=400&fit=crop'),
  ('Пуховик',         'Верхній одяг', 'Розмір L',   'Чоловіча', 'Зима',      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=320&h=400&fit=crop')
ON CONFLICT DO NOTHING;
