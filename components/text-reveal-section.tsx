import React from "react";

import { TextReveal } from "@/components/magicui/text-reveal";

const TextRevealSection = () => {
  return (
    <section className="dark bg-background my-0 ">
      <div className=" flex flex-col items-center justify-center">
        <TextReveal className="font-medium">
          DeFiBolt is the instant Web3 framework designed to empower creators
          and teams to build, deploy, and share powerful DeFi tools at scale.
          Seamlessly spin up on-chain utilities in seconds.
        </TextReveal>
      </div>
    </section>
  );
};

export { TextRevealSection };
