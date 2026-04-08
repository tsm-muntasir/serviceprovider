import { Toaster } from 'react-hot-toast';
import StoreProvider from '@/store/StoreProvider';
import Navbar from '@/components/layout/Navbar';
import './globals.css';

export const metadata = {
  title: 'ServiceFinder — Find Local Services Near You',
  description:
    'Book trusted plumbers, electricians, AC repair, tutors and more near you. Bangladesh\'s leading local service marketplace.',
  keywords: 'plumber, electrician, AC repair, cleaning, tutor, Dhaka, Bangladesh, local services',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          {/* Global toast notifications */}
          <Toaster
            position="top-right"
            gutter={8}
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color:      '#0f172a',
                fontSize:   '14px',
                borderRadius: '12px',
                border:     '1px solid #e2e8f0',
                boxShadow:  '0 4px 6px -1px rgb(0 0 0 / 0.08)',
              },
              success: {
                iconTheme: { primary: '#1D9E75', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#fff' },
              },
            }}
          />

          {/* Navbar is always visible */}
          <Navbar />

          {/* Page content */}
          <main>{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}
