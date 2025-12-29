import React from "react";
import { Card } from "./ui/card";
import { getAuthor } from "@/lib/author";
import { Avatar, AvatarImage } from "./ui/avatar";
import { urlForImage } from "../../sanity/lib/image";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { Facebook, Twitter } from "lucide-react";
import { PortableText } from "@portabletext/react";
import { richTextComponents } from "./rich-text-components";

const AuthorSection = async () => {
  const { author } = await getAuthor();

  if (!author) {
    return null;
  }

  const authorImageUrl = author.image ? urlForImage(author.image) : '/ziad-haytham.jpg';

  return (
    <section className="mt-8 md:mt-12">
      <Card className="p-6 md:p-8 max-w-5xl mx-auto flex flex-col items-center text-center gap-4 md:gap-6 border border-border shadow-sm">
        <Avatar className="w-20 h-20 md:w-24 md:h-24">
          <AvatarImage src={authorImageUrl} alt={author.name} />
        </Avatar>
        <div>
          <h3 className="text-lg md:text-xl font-bold text-foreground">{author.name}</h3>
        </div>
        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none
          prose-p:text-sm prose-p:leading-6 prose-p:text-muted-foreground
          prose-a:text-primary prose-a:font-medium hover:prose-a:opacity-80">
          <PortableText value={author.bio} components={richTextComponents} />
        </div>
        <div className="flex items-center gap-3 pt-2">
          {author.facebook && (
            <Link
              href={author.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <Facebook className="size-4" />
            </Link>
          )}
          {author.twitter && (
            <Link
              href={author.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <Twitter className="size-4" />
            </Link>
          )}
        </div>
      </Card>
    </section>
  );
};

export default AuthorSection;
