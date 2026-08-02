import { ProtectedRoute } from "@/src/components/auth/ProtectedRoute";
import Navbar from "@/src/components/ui/navbar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedRoute>
      <Navbar />
      {children}
    </ProtectedRoute>
  );
}
