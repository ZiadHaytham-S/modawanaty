import SectionTitle from "@/components/section-title";
import { Card } from "@/components/ui/card";
import { getCategories } from "@/lib/category";
import Link from "next/link";
import React from "react";

const CategoriesSection = async () => {
  const { categories } = await getCategories();

  return (
    <section>
      <Card className="p-4 md:p-6 space-y-6 md:space-y-8 border border-border shadow-sm">
        <SectionTitle title="التصنيفات" />
        <div className="flex flex-col gap-3 divide-y divide-border">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/posts?categoryId=${category._id}`}
              className="py-4 first-of-type:pt-0 last-of-type:pb-0 hover:text-primary transition-colors"
            >
              <article className="space-y-1">
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary">
                  {category.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {category.description}
                </p>
              </article>
            </Link>
          ))}
        </div>
      </Card>
    </section>
  );
};

export default CategoriesSection;
