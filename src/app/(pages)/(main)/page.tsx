import { Metadata } from "next";
import PostsSection from "./_components/posts-section";
import CategoriesSection from "./_components/categories-section";
import AuthorSection from "@/components/author-section";
import { revalidateTime } from "@/lib/utils";

export const revalidate = revalidateTime;

export const metadata: Metadata = {
  title: "مدونتي: اكتشف مواضيع متنوعة ومفيدة",
  description:
    "مرحبًا بك في مدونتي! اكتشف معنا مقالات شيقة ومعلومات قيمة في مجموعة متنوعة من المواضيع، بما في ذلك السفر والثقافة والتقنية والطعام وغيرها، مما يسهم في إثراء معرفتك وتوسيع آفاقك.",
};

export default function Home() {
  return (
    <>
      {/* main section */}
      <section className="flex flex-col items-center justify-center gap-6 md:gap-8 text-center px-4 py-8 md:py-16">
        <div className="space-y-4 md:space-y-6">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            مرحبا بك في مدونتي 👋
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
            اكتشف عالمًا جديدًا معي: استمتع بجولة ملهمة في مدونتي، حيث تنتظرك قصص
            شيقة، ومعلومات قيمة، ونصائح ذهبية، وتجارب لا تُنسى تغمرك بسحر الاستكشاف
            وتعزز شغفك بالسفر والتجربة.
          </p>
        </div>
      </section>
      <div className="grid md:grid-cols-5 gap-8 md:gap-12">
        <div className="md:col-span-3">
          <PostsSection />
        </div>
        <div className="md:col-span-2 space-y-8 md:space-y-10">
          <CategoriesSection />
          <AuthorSection />
        </div>
      </div>
    </>
  );
}
