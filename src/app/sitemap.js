import site from "@/data/site";

export default function sitemap() {
  const paths = ["", "/about", "/services", "/work", "/why-us", "/testimonials", "/contact"];
  const now = new Date();

  return paths.map((path) => ({
    url: `${site.url}${path || "/"}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
