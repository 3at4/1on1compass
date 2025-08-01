"use client";

import * as React from "react";
import {
  MoreHorizontal,
  PlusCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

import { goals, kpis } from "@/lib/data";
import { format } from "date-fns";

export default function GoalsPage() {
  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="archived" className="hidden sm:flex">
            Archived
          </TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="outline">
            Export
          </Button>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Goal
            </span>
          </Button>
        </div>
      </div>
      <TabsContent value="all">
        <Card>
          <CardHeader>
            <CardTitle>Goals & KPIs</CardTitle>
            <CardDescription>
              Manage your goals and their key performance indicators.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Goal</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">Deadline</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {goals.map((goal) => {
                  const goalKpis = kpis.filter((kpi) => kpi.goalId === goal.id);
                  return (
                    <React.Fragment key={goal.id}>
                      <TableRow className="bg-muted/50">
                        <TableCell className="font-medium">
                          {goal.title}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{goal.status}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {format(new Date(goal.deadline), "MMMM d, yyyy")}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                aria-haspopup="true"
                                size="icon"
                                variant="ghost"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem>Edit Goal</DropdownMenuItem>
                              <DropdownMenuItem>Add KPI</DropdownMenuItem>
                              <DropdownMenuItem>Delete Goal</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                      {goalKpis.length > 0 && (
                        <TableRow>
                          <TableCell colSpan={4} className="p-0">
                            <div className="p-4 pl-10">
                              <h4 className="text-sm font-semibold mb-2">KPIs</h4>
                              <div className="grid gap-3">
                                {goalKpis.map((kpi) => (
                                  <div key={kpi.id} className="grid grid-cols-[1fr_150px_100px] items-center gap-4">
                                      <div>
                                        <p className="font-medium">{kpi.title}</p>
                                        <p className="text-sm text-muted-foreground">{kpi.current} / {kpi.target} {kpi.unit}</p>
                                      </div>
                                      <Progress value={(kpi.current / kpi.target) * 100} />
                                      <Badge variant={kpi.status === 'On Track' ? 'default' : kpi.status === 'At Risk' ? 'secondary' : 'destructive'} className={`${kpi.status === 'On Track' && "bg-accent text-accent-foreground"}`}>{kpi.status}</Badge>
                                  </div>
                                ))}
                              </div>
                               {goal.actionItems.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="text-sm font-semibold mb-2">Action Items</h4>
                                    <div className="grid gap-2">
                                        {goal.actionItems.map(item => (
                                            <div key={item.id} className="flex items-center space-x-2">
                                                <Checkbox id={item.id} checked={item.completed} />
                                                <label htmlFor={item.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{item.task}</label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                               )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
