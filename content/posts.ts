// Writing registry. Each post is an MDX file in content/writing/ that exports `metadata`.
// Posts with draft: true show only in `next dev`, so nothing unreviewed goes live.

import { metadata as otaDuplicateBookings } from "./writing/ota-duplicate-bookings.mdx";
import { metadata as hotelBusinessDate } from "./writing/hotel-business-date.mdx";
import { metadata as oneServerPerHotel } from "./writing/one-server-per-hotel.mdx";

export type PostMeta = {
  title: string;
  summary: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[];
  draft?: boolean;
};

const all: (PostMeta & { slug: string })[] = [
  { slug: "ota-duplicate-bookings", ...otaDuplicateBookings },
  { slug: "hotel-business-date", ...hotelBusinessDate },
  { slug: "one-server-per-hotel", ...oneServerPerHotel },
];

const showDrafts = process.env.NODE_ENV !== "production";

export const posts = all
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const postSlugs = posts.map((p) => p.slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
