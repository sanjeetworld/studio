import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import { users } from "@/lib/data";
import { Award } from "lucide-react";
import Link from "next/link";

export default function LeaderboardPage() {
  // Sorting logic can be more complex later. For now, we'll use the existing order.
  const topProfiles = users;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline">
          Top Profiles
        </h1>
        <p className="text-muted-foreground">This week's most active students</p>
      </div>
      <Card>
        <CardContent className="p-0">
            <div className="divide-y">
                {topProfiles.map((user, index) => (
                    <div key={user.id} className="flex items-center justify-between p-4 hover:bg-muted/50">
                        <div className="flex items-center gap-4">
                            <span className="text-lg font-bold text-muted-foreground w-6 text-center">{index + 1}</span>
                            <UserAvatar user={user} />
                            <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-muted-foreground">{user.branch}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Award className="h-4 w-4 text-primary" />
                                <span>{user.profileRank}</span>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/profile`}>View Profile</Link>
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
