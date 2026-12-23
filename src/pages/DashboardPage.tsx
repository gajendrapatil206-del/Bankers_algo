import React from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Layers,
  BookOpen,
  HelpCircle,
  ShieldCheck,
  ShieldAlert,
  Activity,
  Bookmark,
  Clock,
  ArrowRight,
  ArrowDown,
  GitBranch,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useSimulation } from '../context/SimulationContext';

const FLOW_STAGES = [
  {
    step: '01',
    title: 'Process Resource Request',
    description:
      'A process Pi submits a Request[i] vector specifying how many instances of each resource type it needs right now.',
    badgeBg: 'bg-[#87CEEB]/45',
  },
  {
    step: '02',
    title: 'Check Need & Available Resources',
    description:
      'Verify Request[i] <= Need[i] (valid claim) and Request[i] <= Available (sufficient free instances currently exist).',
    badgeBg: 'bg-[#FF9ECD]/45',
  },
  {
    step: '03',
    title: 'Temporary Allocation',
    description:
      'Tentatively update Available\' = Available - Request, Allocation\' = Allocation + Request, and Need\' = Need - Request.',
    badgeBg: 'bg-[#FFE66D]/65',
  },
  {
    step: '04',
    title: 'Run Safety Algorithm',
    description:
      'Initialize Work = Available\' and Finish = false. Repeatedly find processes with Need <= Work and simulate releasing their Allocation.',
    badgeBg: 'bg-[#4ECDC4]/40',
  },
  {
    step: '05',
    title: 'Safe State?',
    description:
      'Check whether Finish[i] === true for every process, meaning at least one safe completion sequence exists.',
    badgeBg: 'bg-[#FF6B6B]/25',
  },
  {
    step: '06',
    title: 'Grant Request / Delay or Reject Request',
    description:
      'If SAFE, commit the allocation. If UNSAFE, roll back temporary changes and delay the process to avoid potential deadlock.',
    badgeBg: 'bg-[#4ECDC4]/45',
  },
];

export const DashboardPage: React.FC = () => {
  const { history, savedConfigs } = useSimulation();

  const totalSimulations = history.length;
  const safeSimulations = history.filter((h) => h.isSafe).length;
  const unsafeSimulations = history.filter((h) => !h.isSafe).length;
  const savedCount = savedConfigs.length;
  const mostRecent = history[0] ?? null;

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="card relative overflow-hidden p-6 sm:p-10 lg:p-12">
        {/* Soft decorative candy blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#FFE66D]/30 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-24 w-56 h-56 rounded-full bg-[#87CEEB]/30 blur-2xl"
        />

        <div className="relative z-10 max-w-3xl">
          <Badge tone="blue" className="mb-5">
            Interactive Operating Systems Laboratory
          </Badge>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1F2937] leading-[1.04]">
            BANKER&apos;S ALGORITHM
          </h1>
          <p className="mt-3 text-base sm:text-lg font-bold text-[#C81E1E] tracking-tight">
            Understand. Simulate. Visualize. Master Deadlock Avoidance.
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-2xl">
            An interactive learning platform that demonstrates how operating systems allocate
            resources safely and avoid deadlocks using Banker&apos;s Algorithm.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/simulator/configure"
              className="button button--primary inline-flex items-center gap-2.5 !px-7 !py-3.5 text-sm font-bold tracking-wide"
            >
              <PlusCircle className="w-4 h-4" />
              CREATE MY OWN SIMULATION
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/simulator"
              className="button inline-flex items-center gap-2 !px-5 !py-2.5 text-xs sm:text-sm !text-[#1F2937] hover:!text-[#C81E1E]"
            >
              <Layers className="w-4 h-4 text-[#4ECDC4]" />
              Explore Examples
            </Link>
            <Link
              to="/learn"
              className="button inline-flex items-center gap-2 !px-5 !py-2.5 text-xs sm:text-sm !text-[#1F2937] hover:!text-[#C81E1E]"
            >
              <BookOpen className="w-4 h-4 text-[#FF6B6B]" />
              Learn the Algorithm
            </Link>
            <Link
              to="/quiz"
              className="button inline-flex items-center gap-2 !px-5 !py-2.5 text-xs sm:text-sm !text-[#1F2937] hover:!text-[#C81E1E]"
            >
              <HelpCircle className="w-4 h-4 text-[#3B82F6]" />
              Practice Questions
            </Link>
          </div>
        </div>
      </section>

      {/* Live LocalStorage Statistics */}
      <section aria-label="Simulation statistics">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4 px-1">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#1F2937]">
            Workspace Statistics
          </h2>
          <span className="text-xs font-medium text-[#4B5563]">
            Stored locally in browser LocalStorage
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          <div className="card !p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-[#87CEEB]/35 text-[#1F2937] shadow-[inset_0_-2px_0_rgba(31,41,55,0.08)]">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                Total Simulations
              </p>
              <p className="text-2xl font-extrabold font-mono text-[#1F2937] mt-0.5 tabular-nums">
                {totalSimulations}
              </p>
            </div>
          </div>

          <div className="card !p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-[#4ECDC4]/35 text-[#0F766E] shadow-[inset_0_-2px_0_rgba(15,118,110,0.12)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                Safe Simulations
              </p>
              <p className="text-2xl font-extrabold font-mono text-[#0F766E] mt-0.5 tabular-nums">
                {safeSimulations}
              </p>
            </div>
          </div>

          <div className="card !p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-[#FF6B6B]/25 text-[#C81E1E] shadow-[inset_0_-2px_0_rgba(200,30,30,0.12)]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                Unsafe Simulations
              </p>
              <p className="text-2xl font-extrabold font-mono text-[#C81E1E] mt-0.5 tabular-nums">
                {unsafeSimulations}
              </p>
            </div>
          </div>

          <div className="card !p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-[#FFE66D]/55 text-[#1F2937] shadow-[inset_0_-2px_0_rgba(31,41,55,0.08)]">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                Saved Configurations
              </p>
              <p className="text-2xl font-extrabold font-mono text-[#1F2937] mt-0.5 tabular-nums">
                {savedCount}
              </p>
            </div>
          </div>

          <div className="card !p-5 sm:col-span-2 xl:col-span-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
              <Clock className="w-3.5 h-3.5" />
              <span>Most Recent Simulation</span>
            </div>
            {mostRecent ? (
              <div className="mt-1.5">
                <p className="text-sm font-bold text-[#1F2937] truncate">
                  {mostRecent.name}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Badge tone={mostRecent.isSafe ? 'emerald' : 'rose'}>
                    {mostRecent.isSafe ? 'SAFE' : 'UNSAFE'}
                  </Badge>
                  <span className="text-[11px] font-mono text-[#4B5563] truncate">
                    {mostRecent.isSafe
                      ? mostRecent.safeSequenceNames.join(' → ')
                      : `${mostRecent.processCount}P × ${mostRecent.resourceCount}R`}
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-xs text-[#4B5563]">
                No simulations run yet. Start by creating one!
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Visual Algorithm Overview Flow Diagram */}
      <section aria-label="Algorithm workflow overview">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4 px-1">
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#1F2937]">
              How Banker&apos;s Algorithm Works
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] mt-1">
              Step-by-step deadlock avoidance decision pipeline executed on every resource request.
            </p>
          </div>
          <Link
            to="/request"
            className="button inline-flex items-center gap-1.5 !px-4 !py-2 text-xs font-bold"
          >
            <GitBranch className="w-3.5 h-3.5" />
            Try Resource Request Simulator
          </Link>
        </div>

        <Card padding="none" className="!bg-transparent !shadow-none !p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FLOW_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className="card relative flex flex-col justify-between !p-5 sm:!p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full text-[#1F2937] shadow-[inset_0_-2px_0_rgba(31,41,55,0.08)] ${stage.badgeBg}`}
                    >
                      STAGE {stage.step}
                    </span>
                    {idx < FLOW_STAGES.length - 1 && (
                      <span className="text-[#4B5563] text-[11px] font-mono font-semibold flex items-center gap-1">
                        Next <ArrowRight className="w-3 h-3 hidden md:inline" />
                        <ArrowDown className="w-3 h-3 md:hidden" />
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold tracking-tight text-[#1F2937]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4B5563] leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {idx === FLOW_STAGES.length - 1 && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-[#0F766E] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Safe → Grant
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#C81E1E] font-bold">
                      <XCircle className="w-3.5 h-3.5" /> Unsafe → Rollback
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
};
