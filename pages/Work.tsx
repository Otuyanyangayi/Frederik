
import React from 'react';
import { Heading, Text, List } from '../components/Typography';

const Work: React.FC = () => {
  return (
    <section>
      <div className="mb-16">
        <Heading level={1}>Selected Engagements</Heading>
        <Text secondary>
          Due to the sensitive nature of the work, specific client names are withheld. These summaries reflect the scope and nature of past mandates.
        </Text>
      </div>

      <div className="space-y-12">
        <div>
          <h3 className="text-[17px] font-bold text-[#121212] mb-1">Logistics & Supply Chain</h3>
          <Text>
            Led the post-acquisition integration of a regional distribution network for a FTSE 100 industrial group, resolving deep-seated operational redundancies within six months.
          </Text>
        </div>

        <div>
          <h3 className="text-[17px] font-bold text-[#121212] mb-1">Private Equity Portfolio</h3>
          <Text>
            Acted as interim advisor for a distressed software-as-a-service provider, stabilizing churn and re-architecting the go-to-market strategy prior to a successful secondary sale.
          </Text>
        </div>

        <div>
          <h3 className="text-[17px] font-bold text-[#121212] mb-1">Financial Services</h3>
          <Text>
            Facilitated a complex multi-party restructuring of a boutique investment firm's governance model following a sudden leadership transition.
          </Text>
        </div>

        <div>
          <h3 className="text-[17px] font-bold text-[#121212] mb-1">Energy Infrastructure</h3>
          <Text>
            Provided strategic oversight for a pan-European infrastructure project facing regulatory delays, establishing a new framework for stakeholder communication and risk mitigation.
          </Text>
        </div>
      </div>

      <div>
        <Heading level={2}>Engagement Formats</Heading>
        <Text>
          I offer three primary engagement structures tailored to the urgency and complexity of the problem:
        </Text>
        <List items={[
          "Project-Based Mandate: Defined deliverables with a fixed timeline and fee structure.",
          "Retained Advisor: Ongoing monthly availability for boards and CEOs requiring a sounding board for ad-hoc strategic issues.",
          "Interim Special Envoy: High-intensity, full-time presence during critical 90-day transition periods."
        ]} />
      </div>

      <div className="mt-20 p-8 border border-gray-100 rounded-sm bg-[#fafafa]">
        <Heading level={3}>When I’m Not a Fit</Heading>
        <Text secondary>
          To maintain the quality of my advice, I decline mandates that fall outside my core competencies. I am likely not the right choice for:
        </Text>
        <List items={[
          "General management consulting or high-volume data analysis.",
          "Marketing, branding, or growth-hacking initiatives.",
          "Organizations seeking a 'yes-man' to validate existing internal biases.",
          "Long-term operational roles (I specialize in the 'gap', not the 'steady state')."
        ]} />
      </div>
    </section>
  );
};

export default Work;
