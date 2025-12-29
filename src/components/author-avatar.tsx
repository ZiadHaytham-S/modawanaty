import { FC } from "react";
import { Image } from "sanity";
import { Avatar, AvatarImage } from "./ui/avatar";
import { urlForImage } from "../../sanity/lib/image";
import { Calendar } from "lucide-react";

interface AuthorAvatarProps {
  authorImage?: Image;
  authorName: string;
  publishDate: Date;
}

const AuthorAvatar: FC<AuthorAvatarProps> = ({
  authorImage,
  authorName,
  publishDate,
}) => {
  const imageUrl = authorImage ? urlForImage(authorImage) : '/ziad-haytham.jpg';
  
  return (
    <div className="flex items-center justify-between gap-4 pt-2">
      {/* avatar */}
      <div className="flex items-center gap-3">
        <Avatar className="w-10 h-10">
          <AvatarImage src={imageUrl} alt={authorName} />
        </Avatar>
        <div>
          <p className="font-semibold text-sm text-foreground">{authorName}</p>
        </div>
      </div>
      {/* publish date */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap">
        <Calendar className="size-3.5" />
        <time>
          {new Date(publishDate).toLocaleDateString("ar-MA", {
            day: "numeric",
            month: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
    </div>
  );
};

export default AuthorAvatar;
