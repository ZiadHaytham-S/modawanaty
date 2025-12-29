import { buttonVariants } from "@/components/ui/button";
import { getPost, getRelatedPosts } from "@/lib/post";
import Link from "next/link";
import React from "react";
import BackButton from "../_components/back-button";
import Image from "next/image";
import { urlForImage } from "../../../../../sanity/lib/image";
import AuthorSection from "@/components/author-section";
import { PortableText } from "@portabletext/react";
import SectionTitle from "@/components/section-title";
import RelatedPost from "../_components/related-post";
import { richTextComponents } from "@/components/rich-text-components";
import { notFound } from "next/navigation";
import { revalidateTime } from "@/lib/utils";

export const revalidate = revalidateTime;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  // fetch data
  const { post } = await getPost(params.slug);

  if (!post) {
    return {
      title: `مقال غير موجود - مدونتي`,
      description: `المقال الذي تبحث عنه غير موجود أو تم تحويله.`,
    };
  }

  return {
    title: `${post.title} - مدونتي`,
    description: `${post.description}`,
  };
}

export default async function page({ params }: { params: { slug: string } }) {
  const { post } = await getPost(params.slug);
  const { relatedPosts } = await getRelatedPosts(post?.category._id, post?._id);

  if (!post) {
    return notFound();
  }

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

  const imageUrl = urlForImage(post.mainImage) || fallbackImages[post.slug.current] || '/data/posts-thumbnails/test.jpg';
  return (
    <>
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        {/* post content */}
        <section className="md:col-span-2 space-y-6 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <BackButton />
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <p>
                نشر في:{" "}
                {new Date(post.publishedAt).toLocaleDateString("ar-MA", {
                  dateStyle: "long",
                })}
              </p>
              <span className="text-primary">*</span>
              <Link
                href={`/posts?categoryId=${post.category._id}`}
                className={buttonVariants({ variant: "link", size: "sm" })}
              >
                {post.category?.title}
              </Link>
            </div>
            <small className="text-xs text-muted-foreground block">مدة قراءة المقال: {post.readTime} دقائق</small>
          </div>
          <div className="space-y-3 md:space-y-4">
            <h1 className="font-bold text-3xl md:text-5xl text-foreground leading-tight">
              {post.title}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {post.description}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-xl shadow-sm border border-border">
            <Image
              src={imageUrl}
              alt={post.title}
              width={1440}
              height={360}
              priority
              className="w-full h-auto object-cover aspect-video"
            />
          </div>
          <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none
            prose-headings:font-bold prose-headings:text-foreground
            prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg
            prose-h1:mt-6 prose-h1:mb-4 prose-h2:mt-5 prose-h2:mb-3 prose-h3:mt-4 prose-h3:mb-2
            prose-p:text-base prose-p:leading-7 prose-p:mb-4
            prose-li:text-base prose-li:leading-7
            prose-li:marker:text-primary
            prose-a:text-primary prose-a:font-medium hover:prose-a:opacity-80
            prose-strong:text-foreground prose-strong:font-semibold
            prose-code:text-primary prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
            prose-blockquote:border-primary prose-blockquote:text-muted-foreground prose-blockquote:italic
            prose-img:rounded-lg prose-img:border prose-img:border-border prose-img:shadow-sm
            space-y-6">
            <PortableText value={post.body} components={richTextComponents} />
          </div>
          <AuthorSection />
        </section>
        {/* related posts */}
        {relatedPosts.length ? (
          <section className="flex flex-col gap-6 md:gap-8 py-8">
            <div className="md:sticky md:top-[100px]">
              <SectionTitle title="ذات صلة" />
              <div className="flex flex-col gap-6 md:gap-8 mt-6">
                {relatedPosts.map((post) => (
                  <RelatedPost key={post._id} post={post} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
