"use client"

import About from "@/components/About";
import Banner from "@/components/Banner";
import Celebrate_With_Hich from "@/components/Celebrate_With_Hich";
import Chack_in_out from "@/components/Chack_in_out";
import Create_Memories from "@/components/Create_Memories";
import Enquie_Section from "@/components/Enquie_Section";
import Explore from "@/components/Explore";
import Footer from "@/components/Footer";
import Populer_Rich from "@/components/Populer_Rich";
import Weekdays_Section from "@/components/Weekdays_Section";
import Why_Choose_Us from "@/components/Why_Choose_Us";

export default function Home() {
  return (
    <main className="h-full">
      <Banner/>
      <div className="flex justify-center"><Chack_in_out/></div>
      <About/>
      <Populer_Rich/>
      <Weekdays_Section/>
      <Enquie_Section/>
      <Create_Memories/>
      <Celebrate_With_Hich/>
      <Why_Choose_Us/>
      <Explore/>
      <Footer/>
    </main>
  );
}
