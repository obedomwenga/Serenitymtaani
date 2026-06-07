import { Hero } from "../Hero.tsx";
import { AboutSerenity } from "../AboutSerenity.tsx";
import { Stories } from "../Stories.tsx";
import { Community } from "../Community.tsx";
import { Capsule } from "../Capsule.tsx";
import { Journal } from "../Journal.tsx";

export function Home() {
  return (
    <>
      <Hero />
      <AboutSerenity />
      <Stories />
      <Community />
      <Capsule />
      <Journal />
    </>
  );
}
