CREATE TABLE supplier_products (
  id TEXT PRIMARY KEY,
  source TEXT NOT NULL,
  source_product_id TEXT NOT NULL,
  name TEXT NOT NULL,
  base_price INTEGER NOT NULL,
  old_base_price INTEGER,
  audience TEXT NOT NULL,
  product_group TEXT NOT NULL,
  subcategory TEXT NOT NULL,
  sizes TEXT NOT NULL DEFAULT '[]',
  tags TEXT NOT NULL DEFAULT '[]',
  image_url TEXT,
  source_url TEXT,
  in_stock INTEGER NOT NULL DEFAULT 1,
  active INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  UNIQUE(source, source_product_id)
);
CREATE INDEX supplier_products_active_stock ON supplier_products (active, in_stock);
CREATE INDEX supplier_products_source ON supplier_products (source);
