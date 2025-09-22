import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Head from "next/head";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Head>
        <title>Home — Ntuq I</title>
        <meta name="description" content="Just Taking Care of Your Arabic" />
      </Head>

      <Header />
      <main>
        <Hero />
        <Services/>
      </main>
      <Footer />
    </>
  );
}
