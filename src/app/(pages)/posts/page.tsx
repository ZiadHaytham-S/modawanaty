import PostItem from "@/components/post-item";
import SectionTitle from "@/components/section-title";
import { getPosts } from "@/lib/post";
import { Metadata } from "next";
import React from "react";
import CategoriesFilter from "./_components/categories-filter";
import { getCategories } from "@/lib/category";
import { postsPerPage, revalidateTime } from "@/lib/utils";
import QueryPagination from "./_components/query-pagination";

export const revalidate = revalidateTime;

export const metadata: Metadata = {
  title: "مقالات مدونتي: اكتشف مواضيع متنوعة ومفيدة",
  description:
    "استعرض مقالات مدونتي لتجد مصادر إلهام ومعلومات قيمة في مجموعة متنوعة من المواضيع، بما في ذلك السفر والثقافة والتقنية والطعام وغيرها، مما يسهم في إثراء معرفتك وتوسيع آفاقك.",
};

interface PageProps {
  searchParams: { categoryId?: string; page?: string };
}

export default async function page({ searchParams }: PageProps) {
  const { categoryId, page } = searchParams;
  const { posts } = await getPosts(categoryId);
  const { categories } = await getCategories();
  const totalPages = Math.ceil(posts.length / postsPerPage);
  const currentPage = Number(page) || 1;

  const displayedPosts = posts.slice(
    postsPerPage * (currentPage - 1), 
    postsPerPage * currentPage 
  );

  return (
    <div className="space-y-8 md:space-y-12">
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
        <SectionTitle title="المقالات" />
        <CategoriesFilter categories={categories} />
      </section>
      <section className="grid md:grid-cols-2 gap-6 md:gap-8">
        {displayedPosts.length > 0 ? (
          displayedPosts.map((post) => (
            <PostItem key={post._id} post={post} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground text-lg">لا توجد مقالات في هذا القسم</p>
          </div>
        )}
      </section>
      {displayedPosts.length > 0 && <QueryPagination totalPages={totalPages} />}
    </div>
  );
}
