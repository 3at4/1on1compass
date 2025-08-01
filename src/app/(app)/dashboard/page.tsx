import { DollarSign, Users, Activity, Target } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { RecentRecords } from "@/components/dashboard/recent-records";
import { goals, kpis } from "@/lib/data";

export default function DashboardPage() {
  const onTrackKpis = kpis.filter(kpi => kpi.status === 'On Track').length;
  const totalKpis = kpis.length;
  const progressPercentage = totalKpis > 0 ? (onTrackKpis / totalKpis) * 100 : 0;

  return (
    <div className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Active Goals
                    </CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{goals.filter(g => g.status === 'In Progress').length}</div>
                    <p className="text-xs text-muted-foreground">
                        Currently in progress
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        KPIs On Track
                    </CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{onTrackKpis} / {totalKpis}</div>
                    <p className="text-xs text-muted-foreground">
                        {Math.round(progressPercentage)}% tracking to meet targets
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Completed Goals</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{goals.filter(g => g.status === 'Completed').length}</div>
                    <p className="text-xs text-muted-foreground">
                        Achieved this quarter
                    </p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
                    <div className="text-sm text-muted-foreground">{Math.round(progressPercentage)}%</div>
                </CardHeader>
                <CardContent>
                    <Progress value={progressPercentage} aria-label={`${progressPercentage}% of KPIs are on track`} />
                    <p className="text-xs text-muted-foreground mt-2">
                       A measure of all KPIs on track.
                    </p>
                </CardContent>
            </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
            <OverviewChart kpis={kpis} />
            <RecentRecords />
        </div>
    </div>
  );
}
