'use client';

import { Provider } from 'react-redux';
import { store } from './index';

/**
 * Wraps the Next.js App Router layout with the Redux store.
 * Must be 'use client' because Redux uses browser APIs.
 */
export default function StoreProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
