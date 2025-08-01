"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Kpi } from "@/types"

export function OverviewChart({ kpis }: { kpis: Kpi[] }) {
  const chartData = kpis.map(kpi => ({
    name: kpi.title,
    current: kpi.current,
    target: kpi.target,
    fill: kpi.status === 'On Track' ? 'hsl(var(--accent))' : kpi.status === 'At Risk' ? 'hsl(var(--primary))' : 'hsl(var(--destructive))',
  }))

  const chartConfig = {
    current: {
      label: "Current",
    },
    target: {
      label: "Target",
    },
  }

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>KPI Progress Overview</CardTitle>
        <CardDescription>A look at how your key performance indicators are tracking against their targets.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 15) + (value.length > 15 ? "..." : "")}
            />
            <YAxis />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="current" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
