import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { posts, getPost, formatDate } from "@/lib/insights";
import { img } from "@/lib/images";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <Image
          src={post.image.startsWith("/") ? post.image : img(post.image, 1920)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/50" />
        <div className="container relative py-16 sm:py-24">
          <Link href="/insights" className="text-sm text-teal-300 hover:text-teal-200">
            ← All insights
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
            <span>{post.category}</span>
            <span className="text-navy-400">·</span>
            <span className="text-navy-200">{post.readingTime}</span>
          </div>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-bold sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-navy-100/80">
            {post.author} · {formatDate(post.date)}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-2xl">
          <article className="space-y-6">
            {post.body.map((block, i) =>
              block.type === "h2" ? (
                <h2 key={i} className="pt-2 text-2xl font-bold text-navy-800">
                  {block.text}
                </h2>
              ) : (
                <p key={i} className="text-lg leading-relaxed text-navy-600">
                  {block.text}
                </p>
              ),
            )}
          </article>

          <div className="mt-12 rounded-2xl bg-navy-50 p-8 text-center">
            <h3 className="text-xl font-semibold text-navy-800">
              Want help putting this into practice?
            </h3>
            <p className="mt-2 text-navy-600">
              We help growing teams turn ideas like these into working processes.
            </p>
            <Link href="/contact" className="btn-primary mt-6">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
