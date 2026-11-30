import { Hero } from "@/components/sections/hero";
import { Stories } from "@/components/sections/stories";
import {
  Accreditations,
  CharterIntro,
  FindYourRoute,
  HowWeWork,
  Newsroom,
  OurSchools,
  PivotLife,
  Stats,
  WorkForUs,
} from "@/components/sections/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FindYourRoute />
      <OurSchools />
      <CharterIntro />
      <HowWeWork />
      <Stories />
      <Stats />
      <PivotLife />
      <Newsroom />
      <WorkForUs />
      <Accreditations />
    </>
  );
}
