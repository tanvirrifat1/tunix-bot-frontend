type StockInfo = { inStock: boolean; stockCount: number; isPreOrder?: boolean };

export function isOutOfStock(p: StockInfo): boolean {
  return !p.inStock || p.stockCount <= 0;
}

/** Pre-order: flagged by the API, or out of stock. Pre-orders are orderable with no stock limit. */
export function isPreOrderProduct(p: StockInfo): boolean {
  return p.isPreOrder === true || isOutOfStock(p);
}

/** Max units a customer may order, or null when there is no limit (pre-order). */
export function maxOrderQty(p: StockInfo): number | null {
  return isPreOrderProduct(p) ? null : p.stockCount;
}

export const PRE_ORDER_DELIVERY = 'Delivered in 10-12 days';
export const IN_STOCK_DELIVERY = 'Delivered in 3-5 days';
