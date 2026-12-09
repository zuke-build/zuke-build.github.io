// Products featured in the swag section, from the Zuke shop
// (totollyshop.myspreadshop.net). Hand-maintained: names, links and photo
// URLs as the shop page shows them; update them when the shop changes.
// Prices are left out on purpose: the shop is the one place they are right.

/** The drawing shown when the shop's product photo cannot load. */
export type Garment = "tee" | "hoodie";

/** One featured product: a card that links to its page in the shop. */
export interface SwagItem {
  name: string;
  kind: string;
  href: string;
  /** the shop's product photo, hotlinked from its image server */
  photo: string;
  garment: Garment;
  /** garment colour and which logo lockup prints on it */
  fabric: string;
  logo: "white" | "color";
}

export const shopUrl = "https://totollyshop.myspreadshop.net/";

export const swagItems: SwagItem[] = [
  {
    name: "Zuke White Logo",
    kind: "Men's T-Shirt",
    href: "https://totollyshop.myspreadshop.net/zuke+white+logo-A3257b5cf2c0412af?sellable=rk6hiba9ru7j-6&appearance=2",
    photo: "https://image.spreadshirtmedia.net/image-server/v1/products/T6A2PA8124PT17X81Y30D360409303W21780H25125/views/1/Zuke%20White%20Logo.png?width=600&height=600",
    garment: "tee",
    fabric: "#1d1d1f",
    logo: "white",
  },
  {
    name: "Zuke Logo",
    kind: "Oversized Organic Tee",
    href: "https://totollyshop.myspreadshop.net/zuke+logo-A322ff6da84749a69?sellable=rh4bvkyt282x-2372&appearance=1",
    photo: "https://image.spreadshirtmedia.net/image-server/v1/products/T2372A1PA10945PT17X137Y29D360076053W10583H11642/views/1/Zuke%20Logo.png?width=600&height=600",
    garment: "tee",
    fabric: "#f4f2ee",
    logo: "color",
  },
  {
    name: "Zuke White Logo",
    kind: "Organic Zip Hoodie",
    href: "https://totollyshop.myspreadshop.net/zuke+white+logo-A3257b5cf2c0412af?sellable=rk6hiba9ru7j-93&appearance=2",
    photo: "https://image.spreadshirtmedia.net/image-server/v1/products/T93A2PA8399PT17X86Y10D360409303W21780H25125/views/2/Zuke%20White%20Logo.png?width=600&height=600",
    garment: "hoodie",
    fabric: "#1d1d1f",
    logo: "white",
  },
  {
    name: "Zuke Logo",
    kind: "Heavyweight Zip Hoodie",
    href: "https://totollyshop.myspreadshop.net/zuke+logo-A322ff6da84749a69?sellable=rh4bvkyt282x-2964&appearance=1258",
    photo: "https://image.spreadshirtmedia.net/image-server/v1/products/T2964A1258PA9771PT32X251Y55D360076053W6350H6985/views/1/Zuke%20Logo.png?width=600&height=600",
    garment: "hoodie",
    fabric: "#d9d5cc",
    logo: "color",
  },
];
