
import React from 'react';
import { Heading, Text, List, LinkText } from '../components/Typography';

const Home: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start mb-12 md:mb-16">
        <div className="flex-grow order-2 md:order-1">
          <div className="mb-4">
            <Heading level={1}>Fixing agent and cash-in / cash-out networks when execution breaks down</Heading>
            <p className="text-[18px] md:text-[21px] leading-[1.4] text-[#555] font-medium max-w-2xl font-serif italic mb-6">
              Senior Operator, Advisor & Board Member — Mobile Money, Bank Agent & Cash-in / Cash-out Networks
            </p>
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#707070] block">
              Independent • Selective • Short engagements
            </span>
          </div>
        </div>
        <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 order-1 md:order-2">
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400" 
            alt="Frederik Eijkman" 
            className="w-full h-full object-cover rounded-sm grayscale-[30%] border border-gray-100 shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12">
        <div className="lg:col-span-8">
          {/* What I do */}
          <div className="mb-20">
            <Heading level={2}>What I do</Heading>
            <Text>
              I help fintechs, telcos, and financial institutions stabilise and reset agent, cash-merchant, and cash-in / cash-out networks when execution, liquidity, or governance have broken down.
            </Text>
            <Text>
              I am also engaged by boards and leadership teams to provide independent perspective on execution risk, governance, and system resilience at scale.
            </Text>
          </div>

          {/* Why I’m effective */}
          <div className="mb-20">
            <Heading level={2}>Why I’m effective</Heading>
            <Text>
              I’m effective because I’ve built and operated these systems myself.
            </Text>
            <Text>
              As founder and operator of PEP Intermedius (later PesaTransact), I scaled a cash-merchant and agent network to over 20,000 active touchpoints, processing approximately KES 60 million in daily transaction value at peak.
            </Text>
            <Text>
              Earlier in my career, I developed the aggregator model for mobile money agent networks — later adopted at scale across the M-PESA ecosystem — enabling third-party agent management, liquidity coordination, and operational oversight.
            </Text>
            <Text>
              My work sits at the intersection of governance, liquidity, and last-mile execution — where digital financial systems most often fail under scale.
            </Text>
          </div>

          {/* Typical situations */}
          <div className="mb-20">
            <Heading level={2}>Typical situations I’m brought into</Heading>
            <List items={[
              "Cash-in / cash-out networks under liquidity stress",
              "Agent or merchant networks that are operationally active but economically fragile",
              "Growth that has outpaced structure and operational control",
              "Misaligned liquidity, float, or incentive mechanisms",
              "Boards or investors who no longer trust operational reporting",
              "Transitions, integrations, or exits requiring continuity without founder dependency"
            ]} />
          </div>

          {/* How I work */}
          <div className="mb-20">
            <Heading level={2}>How I work</Heading>
            <List items={[
              "Short, clearly scoped mandates (weeks, not years)",
              "Independent judgment and senior-level intervention",
              "Comfortable operating in imperfect, real-world environments",
              "I focus on stabilisation, decisions, and continuity — not decks."
            ]} />
          </div>

          {/* Availability & contact */}
          <div className="pt-12 border-t border-gray-100">
            <Heading level={2}>Availability & contact</Heading>
            <Text secondary>
              Independent. Selective. Available for short engagements, board roles, and invited speaking.
            </Text>
            <div className="mt-8 flex flex-col space-y-4">
              <LinkText href="mailto:f.eijkman@gmail.com">f.eijkman@gmail.com</LinkText>
              <span className="text-[#121212] font-semibold tabular-nums tracking-wider text-lg">
                +254 724 710361
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
