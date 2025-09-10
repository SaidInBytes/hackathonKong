import Footer from "@/components/footer";
import Header from "@/components/header";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{
    section: string;
  }>;
}

export default async function IntraSectionLayout({ children, params }: LayoutProps) {
  const { section } = await params
  return (
    <div className="flex flex-col min-h-screen">
      <Header title={section} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
