import FormatCards from "../_components/FormatCards";
import Hero from "../_components/Hero";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-10 pt-8 pb-12 lg:gap-12 lg:pt-18">
      <Hero />
      <FormatCards />
    </main>
  );
}
