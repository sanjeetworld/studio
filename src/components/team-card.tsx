import type { Team } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserAvatar } from "./user-avatar";
import { AvatarGroup, Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";


interface TeamCardProps {
  team: Team;
}

export function TeamCard({ team }: TeamCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">{team.name}</CardTitle>
        <CardDescription>{team.event}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="text-sm text-muted-foreground">{team.description}</p>
        <div>
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Roles Needed</h4>
          <div className="flex flex-wrap gap-2">
            {team.rolesNeeded.map((role) => (
              <Badge key={role} variant="secondary">{role}</Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Members</h4>
          <div className="flex items-center space-x-2">
            <TooltipProvider>
                <div className="flex -space-x-2">
                    {team.members.map(member => (
                        <Tooltip key={member.id}>
                            <TooltipTrigger asChild>
                               <UserAvatar user={member} className="border-2 border-background" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{member.name}</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </div>
            </TooltipProvider>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <Button className="w-full">Request to Join</Button>
      </CardFooter>
    </Card>
  );
}
