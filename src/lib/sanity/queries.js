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

// Fetch all active case studies for Results page
export const caseStudiesQuery = `*[_type == "caseStudy" && active == true] | order(displayOrder asc) {
  _id,
  title,
  "slug": slug.current,
  clientName,
  industry,
  shortDescription,
  "coverImageUrl": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  metrics[0...3],
  featured,
  displayOrder
}`;

// Fetch featured case study for Results page
export const featuredCaseStudyQuery = `*[_type == "caseStudy" && active == true && featured == true] | order(displayOrder asc) [0] {
  _id,
  title,
  "slug": slug.current,
  clientName,
  industry,
  shortDescription,
  "coverImageUrl": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  metrics[0...4]
}`;

// Fetch featured case studies for Home page
export const featuredCaseStudiesQuery = `*[_type == "caseStudy" && active == true && featured == true] | order(displayOrder asc) [0...3] {
  _id,
  title,
  "slug": slug.current,
  clientName,
  industry,
  shortDescription,
  "coverImageUrl": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  metrics[0...2]
}`;

// Fetch single case study by slug
export const caseStudyBySlugQuery = `*[_type == "caseStudy" && slug.current == $slug && active == true][0] {
  _id,
  title,
  "slug": slug.current,
  clientName,
  "clientLogoUrl": clientLogo.asset->url,
  "clientLogoAlt": clientLogo.alt,
  industry,
  shortDescription,
  "coverImageUrl": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  challenge,
  strategy,
  solution,
  "servicesUsed": servicesUsed[]->{
    _id,
    title,
    "slug": slug.current
  },
  processSummary,
  resultsSummary,
  metrics,
  beforeAfterMetrics,
  testimonial,
  "gallery": gallery[]{
    "imageUrl": asset->url,
    alt,
    caption
  },
  videoUrl,
  publishedDate,
  seoTitle,
  seoDescription
}`;

// Fetch all active packages ordered by displayOrder
export const packagesQuery = `*[_type == "package" && active == true] | order(displayOrder asc) {
  _id,
  packageName,
  "slug": slug.current,
  tagline,
  monthlyInvestment,
  currency,
  pricingNote,
  minimumCommitment,
  displayOrder
}`;

// Fetch single package by slug
export const packageBySlugQuery = `*[_type == "package" && slug.current == $slug && active == true][0] {
  _id,
  packageName,
  "slug": slug.current,
  tagline,
  description,
  valueProposition,
  idealFor,
  notIdealFor,
  monthlyInvestment,
  currency,
  pricingNote,
  minimumCommitment,
  roiMessaging,
  features,
  noLimitsMessage,
  seoTitle,
  seoDescription
}`;

// Fetch site settings (singleton)
export const siteSettingsQuery = `*[_type == "siteSettings"][0] {
  _id,
  siteName,
  tagline,
  primaryCTA,
  email,
  phone,
  whatsapp,
  address,
  instagramUrl,
  facebookUrl,
  linkedinUrl,
  twitterUrl,
  youtubeUrl
}`;
