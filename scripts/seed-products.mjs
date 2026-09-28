import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8')
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .map((line) => {
      const index = line.indexOf('=');
      return [line.slice(0, index), line.slice(index + 1).replace(/^"|"$/g, '')];
    }),
);

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const products = JSON.parse(fs.readFileSync('app/data/danh-sach.json', 'utf8'));
const rows = products.map((product) => ({
  slug: product.slug,
  img_link: product['img-link'],
  product_name: product['product-name'],
  category: product.category,
  subtitle: product.subtitle ?? null,
  volume: product.volume ?? null,
  description: product.description ?? null,
  result: product.result ?? null,
  usage: product.usage ?? [],
  ingredients: product.ingredients ?? [],
  application: product.application ?? [],
}));

const { error } = await supabase.from('products').upsert(rows, { onConflict: 'slug' });
if (error) throw error;
console.log(`Seeded ${rows.length} products.`);
