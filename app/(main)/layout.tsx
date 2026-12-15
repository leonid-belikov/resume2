import SiteHeader from "../_components/SiteHeader";

// Pages with the standard header; /about renders its own header with the view switch.
export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="page-container flex flex-1 flex-col">
      <SiteHeader />
      {children}
    </div>
  );
}
