// GROQ queries for Sanity CMS

// Fetch all active services ordered by displayOrder
export const servicesQuery = `*[_type == "service" && active == true] | order(displayOrder asc) {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  iconName,
  "imageUrl": serviceImage.asset->url,
  "imageAlt": serviceImage.alt,
  displayOrder,
  isFeatured,
  ctaText
}`;

// Fetch only featured active services for Home page
export const featuredServicesQuery = `*[_type == "service" && active == true && isFeatured == true] | order(displayOrder asc) [0...6] {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  iconName,
  "imageUrl": serviceImage.asset->url,
  "imageAlt": serviceImage.alt,
  ctaText
}`;

// Fetch single service by slug
export const serviceBySlugQuery = `*[_type == "service" && slug.current == $slug && active == true][0] {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  iconName,
  "imageUrl": serviceImage.asset->url,
  "imageAlt": serviceImage.alt,
  overview,
  heroHeadline,
  problem,
  solution,
  process,
  benefits,
  seoTitle,
  seoDescription
}`;
