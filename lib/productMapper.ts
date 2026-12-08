import type { ApiProduct, RobotProduct } from '@/lib/types';

/**
 * Adapts a backend product to the local RobotProduct shape so it can be used with
 * the existing cart / stock-modal code. Fields the backend doesn't send yet
 * (category, rating, reviewCount) fall back to empty values, never invented ones.
 */
export function toRobotProduct(p: ApiProduct): RobotProduct {
  return {
    id: p._id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    price: p.price,
    originalPrice: p.originalPrice,
    inStock: p.inStock,
    stockCount: p.stockCount,
    isPreOrder: p.isPreOrder,
    badge: p.badge,
    image: p.image?.[0] ?? '',
    additionalImages: p.image?.slice(1),
    category: (p.category ?? '') as RobotProduct['category'],
    rating: p.rating ?? 0,
    reviewCount: p.reviewCount ?? 0,
    features: p.features ?? [],
    technicalSpecs: p.technicalSpecs,
    inTheBox: p.inTheBox ?? [],
  };
}
