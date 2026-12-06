import { Suspense } from "react";
import { getProducts } from "@/lib/products";
import ProductsClient from "./ProductsClient";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#FFFFFF" }} />}>
      <ProductsClient initialProducts={products} />
    </Suspense>
  );
}
