import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Challenges } from "@/components/sections/Challenges";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Approach } from "@/components/sections/Approach";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { Philosophy } from "@/components/sections/Philosophy";
import { FoodOperationLab } from "@/components/sections/FoodOperationLab";
import { People } from "@/components/sections/People";
import { JournalTeaser } from "@/components/sections/JournalTeaser";
import { RecruitTeaser } from "@/components/sections/RecruitTeaser";
import { ContactTeaser } from "@/components/sections/ContactTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Challenges />
      <WhatWeDo />
      <Approach />
      <SelectedWorks />
      <Philosophy />
      <FoodOperationLab />
      <People />
      <JournalTeaser />
      <RecruitTeaser />
      <ContactTeaser />
    </>
  );
}
