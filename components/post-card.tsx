// components/home/post-card.tsx
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Heart,
  MessageCircle,
  Share2,
  Repeat2,
  Dot,
} from "lucide-react";

type PostAuthor = {
  name: string;
  username: string;
  avatar?: string;
};

export type Post = {
  id: string;
  author: PostAuthor;
  createdAt: string;
  text: string;
  tags?: string[];
  vibe?: string;
};

export function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(
    Math.floor(Math.random() * 90) + 10
  );

  const toggleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <Card className="border-border/70 bg-card/80">
      <CardContent className="p-3 md:p-4">
        {/* Header */}
        <div className="mb-2 flex items-start gap-2.5">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-[11px]">
              {post.author.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-x-1 text-xs">
              <span className="font-semibold">{post.author.name}</span>
              <span className="text-muted-foreground">
                @{post.author.username}
              </span>
              <Dot className="h-3 w-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">
                {post.createdAt}
              </span>
            </div>
            {post.vibe && (
              <div className="mt-0.5">
                <Badge
                  variant="outline"
                  className="rounded-full border-border/60 bg-muted/60 px-2 py-0 text-[9px] uppercase tracking-wide"
                >
                  {post.vibe}
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="ml-10 space-y-2">
          <p className="text-sm leading-snug">{post.text}</p>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 text-[11px] text-primary">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={toggleLike}
              >
                <Heart
                  className={`h-4 w-4 ${
                    liked ? "fill-primary text-primary" : ""
                  }`}
                />
              </Button>
              <span>{likeCount}</span>

              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
              >
                <Repeat2 className="h-4 w-4" />
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
