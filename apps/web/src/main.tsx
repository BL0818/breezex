import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { applyThemeToDocument, getStoredTheme } from '@breezex/utils';
import App from './App';
import 'virtual:uno.css';
import './index.css';

const storedTheme = getStoredTheme();
if (storedTheme) {
  applyThemeToDocument(storedTheme);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
