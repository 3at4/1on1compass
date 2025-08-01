import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { records, goals, users } from "@/lib/data"
import { format } from "date-fns"

export function RecentRecords() {
  const recentRecords = records.slice(0, 5);

  return (
    <Card className="col-span-1 lg:col-span-1">
      <CardHeader>
        <CardTitle>Recent 1-on-1s</CardTitle>
        <CardDescription>
          A log of your most recent conversations.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {recentRecords.map((record) => {
            const goal = goals.find(g => g.id === record.goal_id);
            const participant = users.find(u => u.id === record.participants[1].id);
            return (
                <div key={record.id} className="flex items-center justify-between space-x-4">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage src={participant?.avatar} data-ai-hint="person" />
                      <AvatarFallback>{participant?.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium leading-none">{record.title}</p>
                      <p className="text-sm text-muted-foreground">
                        With {participant?.name} on {format(new Date(record.date), "MMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                   <Badge variant={record.status === 'Published' ? 'default' : 'secondary'} className="bg-accent text-accent-foreground">{record.status}</Badge>
                </div>
            )
        })}
      </CardContent>
    </Card>
  )
}
