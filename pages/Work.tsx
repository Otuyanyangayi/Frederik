
import React from 'react';
import { Heading, Text, List } from '../components/Typography';

const Work: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto">
      <div className="mb-20 md:mb-32 max-w-2xl">
        <Heading level={1}>Selected Engagements</Heading>
        <Text secondary>
          I work quietly and selectively. The examples below reflect representative engagements rather than an exhaustive client list.
        </Text>
      </div>

      <div className="space-y-16 mb-32">
        <div className="group border-b border-gray-100 pb-12 transition-colors hover:border-[#121212]">
          <h3 className="text-[15px] font-bold uppercase tracking-widest text-[#707070] mb-4">Standard Bank (South Africa)</h3>
          <p className="text-[18px] md:text-[20px] text-[#222222] leading-[1.6]">
            Advisory on scaling and stabilising an existing bank agency network, with focus on governance, execution risk, and operational resilience.
          </p>
        </div>

        <div className="group border-b border-gray-100 pb-12 transition-colors hover:border-[#121212]">
          <h3 className="text-[15px] font-bold uppercase tracking-widest text-[#707070] mb-4">bKash (Bangladesh)</h3>
          <p className="text-[18px] md:text-[20px] text-[#222222] leading-[1.6]">
            Designed the foundational agent network framework during early-stage scale-up.
          </p>
        </div>

        <div className="group border-b border-gray-100 pb-12 transition-colors hover:border-[#121212]">
          <h3 className="text-[15px] font-bold uppercase tracking-widest text-[#707070] mb-4">Paga (Nigeria)</h3>
          <p className="text-[18px] md:text-[20px] text-[#222222] leading-[1.6]">
            Developed the super-agent / aggregator model to support scalable distribution and liquidity management.
          </p>
        </div>
      </div>

      <div className="mb-32">
        <Heading level={2}>Thought leadership</Heading>
        <div className="bg-[#f8f8f8] p-8 md:p-12 rounded-sm inline-block">
          <p className="text-xl md:text-2xl font-serif text-[#121212] italic mb-4">"Bridges to Cash"</p>
          <Text secondary>
            Co-author of academic paper on liquidity management in mobile money agent networks and financial inclusion.
          </Text>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
        <div>
          <Heading level={2}>Engagement formats</Heading>
          <List items={[
            "Operational diagnostic & reset sprints (2–4 weeks)",
            "Interim operational stewardship (part-time, defined mandate)",
            "Board and investor advisory on execution risk, liquidity, and governance",
            "Transition, handover, and reputationally safe exit support"
          ]} />
        </div>
        
        <div className="bg-[#121212] p-8 md:p-12 text-white rounded-sm">
          <h2 className="text-xl font-serif font-bold mb-6">When I’m not a fit</h2>
          <div className="opacity-80 text-[15px] leading-relaxed">
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="shrink-0 text-gray-500">/</span>
                <p>If you are looking for growth hacking, pitch decks, or fundraising support</p>
              </li>
              <li className="flex items-start gap-4">
                <span className="shrink-0 text-gray-500">/</span>
                <p>If execution authority cannot be delegated</p>
              </li>
              <li className="flex items-start gap-4">
                <span className="shrink-0 text-gray-500">/</span>
                <p>If difficult operational or governance issues are off-limits</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
