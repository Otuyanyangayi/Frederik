
import React from 'react';
import { Heading, Text, List, LinkText } from '../components/Typography';

const Home: React.FC = () => {
  return (
    <section>
      {/* Hero Section */}
      <div className="mb-24">
        <Heading level={1}>Strategic counsel for high-stakes transitions and structural complexity.</Heading>
        <Text secondary>
          Supporting boards, investors, and senior executives with independent judgment when standard solutions are insufficient.
        </Text>
      </div>

      {/* What I Do */}
      <div>
        <Heading level={2}>What I Do</Heading>
        <Text>
          I provide problem-focused advisory work that bridges the gap between high-level strategy and operational reality. I am typically engaged during periods of significant organizational stress, rapid scaling, or structural transition where an external, objective perspective is required to resolve conflicting priorities and stabilize outcomes.
        </Text>
      </div>

      {/* Why I’m Effective */}
      <div>
        <Heading level={2}>Why I’m Effective</Heading>
        <Text>
          My credibility is built on years of operator-led experience, not just theoretical biography. I approach every mandate with the mindset of someone who has held the line, managed the P&L, and navigated the political complexities of large-scale transformations. This background allows me to provide advice that is not only strategically sound but practically executable.
        </Text>
      </div>

      {/* Typical Situations */}
      <div>
        <Heading level={2}>Typical Situations</Heading>
        <List items={[
          "Pre- and post-merger integration requiring neutral oversight of cultural and operational alignment.",
          "Distressed or underperforming business units where a turnaround or orderly wind-down is necessary.",
          "Complex multi-stakeholder negotiations where the board requires a proxy to facilitate consensus.",
          "Leadership transitions during high-growth phases that outpace internal governance structures.",
          "Crisis management involving reputational risk and organizational restructuring."
        ]} />
      </div>

      {/* How I Work */}
      <div>
        <Heading level={2}>How I Work</Heading>
        <Text>
          I prioritize judgment over volume. My engagements are deliberately kept short and highly focused to ensure maximum impact and objectivity.
        </Text>
        <List items={[
          "Surgical, short-term mandates (typically 3–6 months).",
          "Fixed deliverables with clear exit parameters.",
          "Direct access to the primary decision-maker (Board or CEO).",
          "Absolute discretion; no case studies or public attribution."
        ]} />
      </div>

      {/* Availability & Contact */}
      <div>
        <Heading level={2}>Availability & Contact</Heading>
        <Text>
          I am currently accepting inquiries for late Q3 2024. For a confidential discussion regarding a potential mandate, please reach out via email or phone.
        </Text>
        <div className="mt-8 flex flex-col space-y-2">
          <LinkText href="mailto:frederik@eijkman.example">frederik@eijkman.example</LinkText>
          <span className="text-[#222222]">+44 20 7946 0123</span>
        </div>
      </div>
    </section>
  );
};

export default Home;
