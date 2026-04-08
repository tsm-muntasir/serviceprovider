/**
 * Dashboard group layout.
 * Actual auth/role guarding is done inside each page's DashboardShell.
 * This layout just passes children through — no extra chrome needed here
 * because Navbar is already in the root layout.
 */
export default function DashboardLayout({ children }) {
  return <>{children}</>;
}
