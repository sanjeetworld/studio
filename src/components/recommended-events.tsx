import { personalizedEventSuggestions } from "@/ai/flows/personalized-event-suggestions";
import { currentUser, events } from "@/lib/data";
import { EventCard } from "./event-card";

export async function RecommendedEvents() {
  const recommendedEventsData = await personalizedEventSuggestions({
    skills: currentUser.skills,
    interests: currentUser.interests,
    events: events,
  });

  // Sort by relevance score, descending
  const sortedEvents = recommendedEventsData.sort((a, b) => b.relevanceScore - a.relevanceScore);

  if (!sortedEvents || sortedEvents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center h-[400px]">
        <h3 className="text-xl font-medium">No recommendations for you right now</h3>
        <p className="text-muted-foreground mt-2">
          Update your skills and interests in your profile for better suggestions.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {sortedEvents.map((eventData) => (
        <EventCard 
            key={eventData.title} 
            event={eventData}
            isRecommended={true}
            relevanceScore={eventData.relevanceScore}
        />
      ))}
    </div>
  );
}
