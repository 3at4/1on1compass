import { MoreHorizontal, PlusCircle, User, Calendar } from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

import { records, goals, users } from "@/lib/data";
import { format } from "date-fns";

export default function RecordsPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center">
            <div>
                <CardTitle>1-on-1 Records</CardTitle>
                <CardDescription>
                  A history of all your one-on-one meetings.
                </CardDescription>
            </div>
            <div className="ml-auto">
                 <Button size="sm" className="h-8 gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Add Record
                    </span>
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Meeting</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">
                Linked Goal
              </TableHead>
              <TableHead className="hidden md:table-cell">
                Participants
              </TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => {
              const goal = goals.find((g) => g.id === record.goal_id);
              return (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.title}</TableCell>
                  <TableCell>
                    <Badge variant={record.status === 'Published' ? 'default' : 'secondary'} className={`${record.status === 'Published' && "bg-accent text-accent-foreground"}`}>{record.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {goal?.title || "N/A"}
                  </TableCell>
                   <TableCell className="hidden md:table-cell">
                    <div className="flex -space-x-2 overflow-hidden">
                        {record.participants.map(p => (
                            <Image
                                key={p.id}
                                className="inline-block h-6 w-6 rounded-full ring-2 ring-background"
                                src={p.avatar}
                                alt={p.name}
                                width={24}
                                height={24}
                                data-ai-hint="person"
                            />
                        ))}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(new Date(record.date), "MMMM d, yyyy")}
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
                        <DropdownMenuItem>View</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground">
          Showing <strong>1-3</strong> of <strong>3</strong> records
        </div>
      </CardFooter>
    </Card>
  );
}
