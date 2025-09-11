import { GreetingCard } from "./extensions/greeting-card.tsx";
import { RepliesCard } from "./extensions/replies-card.tsx";
import { TasksCard } from "./extensions/tasks-card.tsx";
import { OnboardingCard } from "./extensions/onboarding-card.tsx";
import { PerformanceCard } from "./extensions/performance-card.tsx";
import { SignalsCard } from "./extensions/signals/signals-card.tsx";

export function Dashboard() {
  // return <div className={"h-full w-full grid grid-cols-3 grid-rows-5 gap-2 p-4 "}>
  return <div className={"h-full w-full grid grid-cols-[1fr_1fr_minmax(200px,408px)] grid-rows-[142px_148px_minmax(200px,1fr)] gap-2 p-4 "}>
    <GreetingCard />
    <RepliesCard />
    <TasksCard className="col-span-2 col-start-1 row-start-2" />
    <SignalsCard className="col-span-2 row-span-3 col-start-1 row-start-3" />
    <PerformanceCard className="row-span-2 col-start-3 row-start-1" />
    <OnboardingCard className="row-span-3 col-start-3 row-start-3" />
  </div>;
}