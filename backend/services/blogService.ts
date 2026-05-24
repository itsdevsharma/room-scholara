import { connectToDatabase } from "@/backend/db/mongodb";
import { seedBlogs } from "@/lib/seedData";
import { BlogModel } from "@/backend/models/Blog";

export async function getPublishedBlogs() {
  if (!process.env.MONGODB_URI) {
    return seedBlogs.filter((b) => b.status === "published").map((b, idx) => ({ ...b, _id: `seed-${idx}`, createdAt: new Date().toISOString() }));
  }

  await connectToDatabase();
  const existingCount = await BlogModel.countDocuments();
  if (existingCount === 0) {
    await BlogModel.insertMany(seedBlogs);
  }

  return BlogModel.find({ status: "published" }).sort({ createdAt: -1 }).lean();
}

export async function getPublishedBlogBySlug(slug: string) {
  if (!process.env.MONGODB_URI) {
    const blog = seedBlogs.find((b) => b.slug === slug && b.status === "published");
    return blog ? { ...blog, _id: "seed", createdAt: new Date().toISOString() } : null;
  }

  await connectToDatabase();
  return BlogModel.findOne({ slug, status: "published" })
    .select("title slug description content featuredImage language status createdAt")
    .lean<{
      _id: string;
      title: string;
      slug: string;
      description: string;
      content: string;
      featuredImage: string;
      language: "en" | "zh";
      status: "draft" | "published";
      createdAt: Date;
    } | null>();
}

