import groq from "groq";
import {
  categories,
  collections,
  featuredItems,
  getCategoryBySlug as getSeedCategoryBySlug,
  getCollections as getSeedCollections,
  getItemBySlug as getSeedItemBySlug,
  getItemsByCategory as getSeedItemsByCategory,
  getJournalEntries as getSeedJournalEntries,
  journalEntries,
  siteStats,
  type Category,
  type Collection,
  type Item,
  type JournalEntry,
} from "@/lib/site-data";
import { sanityClient } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";

const categoriesQuery = groq`*[_type == "category"] | order(name asc){
  "slug": slug.current,
  name,
  description,
  focus
}`;

const itemsQuery = groq`*[_type == "item"] | order(name asc){
  "slug": slug.current,
  name,
  "categorySlug": category->slug.current,
  "category": category->name,
  "brand": coalesce(brand->name, ""),
  priceBand,
  verdict,
  summary,
  whyItMadeTheList
}`;

const collectionsQuery = groq`*[_type == "collection"] | order(title asc){
  "slug": slug.current,
  kicker,
  title,
  summary
}`;

const journalEntriesQuery = groq`*[_type == "journalEntry"] | order(title asc){
  "slug": slug.current,
  title,
  category,
  readingTime,
  excerpt
}`;

async function fetchFromSanity<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured || !sanityClient) {
    return null;
  }

  try {
    return await sanityClient.fetch<T>(query);
  } catch {
    return null;
  }
}

export async function getHomePageContent() {
  const [cmsCategories, cmsItems, cmsCollections, cmsJournalEntries] =
    await Promise.all([
      fetchFromSanity<Category[]>(categoriesQuery),
      fetchFromSanity<Item[]>(itemsQuery),
      fetchFromSanity<Collection[]>(collectionsQuery),
      fetchFromSanity<JournalEntry[]>(journalEntriesQuery),
    ]);

  return {
    categories: cmsCategories?.length ? cmsCategories : categories,
    collections: cmsCollections?.length ? cmsCollections : collections,
    featuredItems: cmsItems?.length ? cmsItems.slice(0, 6) : featuredItems,
    journalEntries: cmsJournalEntries?.length ? cmsJournalEntries : journalEntries,
    siteStats,
  };
}

export async function getAllCategories() {
  const cmsCategories = await fetchFromSanity<Category[]>(categoriesQuery);
  return cmsCategories?.length ? cmsCategories : categories;
}

export async function getCategoryBySlug(slug: string) {
  const allCategories = await getAllCategories();
  return allCategories.find((category) => category.slug === slug) || getSeedCategoryBySlug(slug);
}

export async function getItemBySlug(slug: string) {
  const cmsItems = await fetchFromSanity<Item[]>(itemsQuery);
  return cmsItems?.find((item) => item.slug === slug) || getSeedItemBySlug(slug);
}

export async function getItemsByCategory(slug: string) {
  const cmsItems = await fetchFromSanity<Item[]>(itemsQuery);
  return cmsItems?.filter((item) => item.categorySlug === slug) || getSeedItemsByCategory(slug);
}

export async function getAllItems() {
  const cmsItems = await fetchFromSanity<Item[]>(itemsQuery);
  return cmsItems?.length ? cmsItems : featuredItems;
}

export async function getAllCollections() {
  const cmsCollections = await fetchFromSanity<Collection[]>(collectionsQuery);
  return cmsCollections?.length ? cmsCollections : getSeedCollections();
}

export async function getAllJournalEntries() {
  const cmsJournalEntries = await fetchFromSanity<JournalEntry[]>(journalEntriesQuery);
  return cmsJournalEntries?.length ? cmsJournalEntries : getSeedJournalEntries();
}
