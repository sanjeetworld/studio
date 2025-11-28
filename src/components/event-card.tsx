import Image from "next/image";
import type { Event } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Ticket } from "lucide-react";
import { formatDate } from "@/lib/utils";

type RecommendedEvent = Event & { relevanceScore?: number };

interface EventCardProps {
  event: RecommendedEvent;
  isRecommended?: boolean;
  relevanceScore?: number;
}

export function EventCard({ event, isRecommended = false, relevanceScore }: EventCardProps) {
  const seatsAvailable = event.seatsLeft > 0;
  const isToday = new Date(event.date).toDateString() === new Date().toDateString();
  const finalRelevanceScore = relevanceScore ?? event.relevanceScore;

  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="relative">
        <Image
          src={event.bannerUrl}
          alt={event.title}
          width={600}
          height={300}
          className="w-full h-40 object-cover"
          data-ai-hint="event banner"
        />
        <div className="absolute top-2 left-2 flex gap-2">
            {isToday && <Badge>Today</Badge>}
            {!seatsAvailable && <Badge variant="destructive">Full</Badge>}
            {isRecommended && finalRelevanceScore && <Badge variant="secondary">Relevance: {Math.round(finalRelevanceScore * 100)}%</Badge>}
        </div>
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg">{event.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{event.organizedBy}</p>
      </CardHeader>
      <CardContent className="flex-grow space-y-3 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>
            {formatDate(event.date)} at {event.time}
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{event.venue}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>
            {event.seatsLeft} of {event.totalSeats} seats left
          </span>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4 flex gap-2">
        <Button
          className="w-full"
          disabled={!seatsAvailable}
        >
          <Ticket className="mr-2 h-4 w-4" />
          {seatsAvailable ? "Book Ticket" : "Event Full"}
        </Button>
        <Button variant="outline" className="w-full">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
