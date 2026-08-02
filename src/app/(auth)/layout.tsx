import { GuestRoute } from "@/src/components/auth/GuestRoute";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <GuestRoute>{children}</GuestRoute>;
}
