import { Post } from "@/types/interfaces";
import Link from "next/link";
import { FC } from "react";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { urlForImage } from "../../sanity/lib/image";
import AuthorAvatar from "./author-avatar";

interface PostItemProps {
  post: Post;
}

const PostItem: FC<PostItemProps> = ({ post }) => {
  const imageUrl = urlForImage(post.mainImage);
  
  // الصور الصحيحة لكل مقالة - 9 مقالات فقط
  const fallbackImages: { [key: string]: string } = {
    'afdhl-alnsaeh-lthsyn-altghthyh-walhfaz-ala-shh-jydh': '/data/posts-thumbnails/thumb1.png', // تغذية
    'kyfyh-thsyn-adaa-alfryq-wzyadh-alintajyh-fy-byeh-alaml': '/data/posts-thumbnails/thumb2.jpg', // عمل
    'afdhl-allghat-albrmjyh-ltalmha-fy-aam-2024': '/data/posts-thumbnails/thumb3.jpg', // برمجة
    'kyfyh-tazyz-alibdaa-walintajyh-fy-amlk-alywmy': '/data/posts-thumbnails/thumb4.jpg', // ابداع/عمل
    'astratyjyat-faalh-lthsyn-jwdh-alnwm-walastrkhaa': '/data/posts-thumbnails/thumb5.jpg', // نوم/صحة
    'kyfyh-thsyn-idarh-almal-alshkhsy-lthqyq-alastqrar-almaly': '/data/posts-thumbnails/thumb6.jpg', // مال
    'afdhl-alwjhat-alsyahyh-llsfr-fy-fsl-alsyf': '/data/posts-thumbnails/thumb7.jpg', // سفر
    'fwaed-mmarsh-alryadhh-alywmyh-lshh-aljsm-walaql': '/data/posts-thumbnails/thumb8.jpg', // رياضة
    'fwaed-alatamh-alshyh-lthsyn-alhdhm-walshh-alaamh': '/data/posts-thumbnails/thumb9.jpg', // تغذية
  };
  
  const displayImageUrl = imageUrl || fallbackImages[post.slug.current] || '/data/posts-thumbnails/test.jpg';
  
  return (
    <Link href={`/post/${post.slug.current}`}>
      <Card className="group overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col md:flex-row h-full">
        <div className="relative w-full md:w-80 h-48 md:h-auto overflow-hidden bg-secondary">
          <Image
            src={displayImageUrl}
            alt={post.title}
            width={640}
            height={320}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4 md:p-6 flex flex-col justify-between flex-1 space-y-4">
          <div className="space-y-3">
            <div className="inline-flex">
              <span className="text-xs font-medium py-1 px-3 bg-secondary text-primary rounded-full">
                {post.category.title}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {post.description}
            </p>
          </div>
          <AuthorAvatar
            authorImage={post.author.image}
            authorName={post.author.name}
            publishDate={post.publishedAt}
          />
        </div>
      </Card>
    </Link>
  );
};

export default PostItem;
