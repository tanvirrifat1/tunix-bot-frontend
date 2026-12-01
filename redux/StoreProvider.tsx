'use client';

import { useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@/redux/store';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  // Lazy initializer creates the store once per client (and once per server render).
  const [store] = useState(makeStore);
  return <Provider store={store}>{children}</Provider>;
}
