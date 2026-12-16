import SiteHeader from "../_components/SiteHeader";

// Pages with the standard header; /about renders the header itself to add the view switch.
export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteHeader />
      <div className="page-container flex flex-1 flex-col">{children}</div>
    </>
  );
}
