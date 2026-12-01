
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About"
import { Contact } from "@/components/contact/Contact"
import Archive from "@/components/archive/Archive"

export default function Home() {
  return (
    <div>
      <main>
        <Hero />
        <About />
        <Archive />
        <Contact />
      </main>
    </div>
  );
}
