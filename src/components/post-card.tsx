import Image from "next/image";
import type { Post } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, ThumbsUp } from "lucide-react";
import { UserAvatar } from "./user-avatar";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <UserAvatar user={post.author} />
          <div className="grid gap-1">
            <CardTitle className="text-base font-medium">
              {post.author.name}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {post.author.branch} &middot; {post.author.year}rd Year
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-foreground">{post.content}</p>
        {post.imageUrl && (
          <div className="rounded-lg overflow-hidden border">
            <Image
              src={post.imageUrl}
              alt="Post image"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
              data-ai-hint="post image"
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t pt-4">
        <div className="flex gap-4">
          <Button variant="ghost" size="sm">
            <ThumbsUp className="mr-2 h-4 w-4" />
            {post.likes} Likes
          </Button>
          <Button variant="ghost" size="sm">
            <MessageCircle className="mr-2 h-4 w-4" />
            {post.comments.length} Comments
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
            })}
        </p>
      </CardFooter>
    </Card>
  );
}
