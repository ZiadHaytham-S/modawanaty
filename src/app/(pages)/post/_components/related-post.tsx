import { Post } from "@/types/interfaces";
import Link from "next/link";
import { FC } from "react";

interface RelatedPostProps {
  post: Post;
}

const RelatedPost: FC<RelatedPostProps> = ({ post }) => {
  return (
    <Link href={`/post/${post.slug.current}`}>
      <article className="group space-y-2 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer">
        <div className="inline-block">
          <span className="text-xs font-medium py-1 px-2.5 rounded-full bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
            {post.category.title}
          </span>
        </div>
        <h3 className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground gap-2">
          <p>{post.author.name}</p>
          <time>
            {new Date(post.publishedAt).toLocaleDateString("ar-MA", {
              day: "numeric",
              month: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
      </article>
    </Link>
  );
};

export default RelatedPost;
