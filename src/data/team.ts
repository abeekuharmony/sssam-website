/**
 * SSSAM LIMITED — leadership
 * --------------------------
 * ⚠️ PLACEHOLDER people. Replace each name, role, photo and (optional) short
 * bio with SSSAM's real leadership. Drop photos at the `image` paths in
 * /public/images/team/. Add or remove entries freely — the About page adapts.
 */

export type Leader = {
  name: string;
  role: string;
  image: string; // ⚠️ PLACEHOLDER photo path
  initials: string; // shown until a real photo is added
};

export const leadership: Leader[] = [
  {
    name: "Leadership Name",
    role: "Managing Director",
    image: "/images/team/leader-1.jpg",
    initials: "MD",
  },
  {
    name: "Leadership Name",
    role: "Director of Operations",
    image: "/images/team/leader-2.jpg",
    initials: "DO",
  },
  {
    name: "Leadership Name",
    role: "Head of Aviation Services",
    image: "/images/team/leader-3.jpg",
    initials: "AV",
  },
];
