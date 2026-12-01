import { Suspense } from 'react';
import type { Metadata } from 'next';
import { API_BASE_URL } from '@/lib/config';
import type { ApiProduct, ApiResponse } from '@/lib/types';
import ProductDetails, { ProductDetailsSkeleton } from './ProductDetails';

export async function generateMetadata({
  params,
}: PageProps<'/shop/[id]'>): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await fetch(`${API_BASE_URL}/product/get-details/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(String(res.status));
    const json: ApiResponse<ApiProduct> = await res.json();
    return {
      title: `${json.data.name} | Zovion Tech`,
      description: json.data.tagline,
    };
  } catch {
    return { title: 'Product | Zovion Tech' };
  }
}

// Not async: the params promise is handed to the client component, which
// resolves it inside Suspense and loads the product via RTK Query.
export default function ProductDetailPage({ params }: PageProps<'/shop/[id]'>) {
  return (
    <Suspense fallback={<ProductDetailsSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
