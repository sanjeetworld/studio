import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { currentUser, posts, teams } from "@/lib/data";
import { UserAvatar } from "@/components/user-avatar";
import { PostCard } from "@/components/post-card";
import { TeamCard } from "@/components/team-card";
import { Award } from "lucide-react";

export default function ProfilePage() {
  const userPosts = posts.filter(p => p.author.id === currentUser.id);
  const userTeams = teams.filter(t => t.members.some(m => m.id === currentUser.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <UserAvatar user={currentUser} className="w-24 h-24 text-3xl" />
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold font-headline">{currentUser.name}</h1>
                    <p className="text-muted-foreground">{currentUser.branch} &middot; {currentUser.year}rd Year</p>
                  </div>
                   <Badge variant="secondary" className="mt-2 sm:mt-0">
                    <Award className="mr-2 h-4 w-4"/>
                    {currentUser.profileRank}
                  </Badge>
              </div>
              <p className="mt-4 text-sm text-foreground max-w-prose">
                {currentUser.bio}
              </p>
              <div className="mt-6">
                  <Button>Edit Profile</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Skills</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {currentUser.skills.map(skill => (
                <Badge key={skill} variant="default">{skill}</Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Interests</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {currentUser.interests.map(interest => (
                <Badge key={interest} variant="outline">{interest}</Badge>
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <Tabs defaultValue="posts">
                <TabsList className="mb-4">
                    <TabsTrigger value="posts">Posts</TabsTrigger>
                    <TabsTrigger value="teams">Teams</TabsTrigger>
                    <TabsTrigger value="events">Events Attended</TabsTrigger>
                </TabsList>
                <TabsContent value="posts" className="space-y-6">
                     {userPosts.length > 0 ? (
                        userPosts.map(post => <PostCard key={post.id} post={post} />)
                     ) : (
                        <p className="text-muted-foreground text-center py-8">No posts yet.</p>
                     )}
                </TabsContent>
                <TabsContent value="teams" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {userTeams.length > 0 ? (
                        userTeams.map(team => <TeamCard key={team.id} team={team} />)
                     ) : (
                        <p className="text-muted-foreground text-center py-8 col-span-2">Not part of any teams yet.</p>
                     )}
                </TabsContent>
                <TabsContent value="events">
                    <p className="text-muted-foreground text-center py-8">Event attendance history will appear here.</p>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
}
