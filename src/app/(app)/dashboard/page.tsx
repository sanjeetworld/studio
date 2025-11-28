import { PlusCircle, File, ListFilter } from "lucide-react";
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
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { PostCard } from "@/components/post-card";
import { posts, currentUser } from "@/lib/data";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/user-avatar";

export default function DashboardPage() {
  const postTypes = ["All Posts", "My Branch", "Event Experiences", "Team Requests"];

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Tabs defaultValue="All Posts">
        <div className="flex items-center">
          <TabsList>
            {postTypes.map(type => (
              <TabsTrigger key={type} value={type}>{type}</TabsTrigger>
            ))}
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-7 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filter
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>
                  Latest
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Popular</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" variant="outline" className="h-7 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export
              </span>
            </Button>
          </div>
        </div>
        <TabsContent value="All Posts">
            <div className="grid gap-4 md:gap-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-start gap-4">
                            <UserAvatar user={currentUser} />
                            <div className="grid gap-1.5 flex-1">
                                <Textarea placeholder="What's on your mind?" className="min-h-[60px]" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardFooter className="flex justify-between">
                         <Button variant="ghost" size="sm">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Image
                        </Button>
                        <Button>Post</Button>
                    </CardFooter>
                </Card>
                <div className="grid gap-4 md:gap-8">
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </TabsContent>
        {/* Add TabsContent for other filters */}
      </Tabs>
    </div>
  );
}
