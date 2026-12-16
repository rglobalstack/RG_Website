import Art from "./Art";
import type { Product, Category } from "@/lib/catalog";
import type { ProductMedia } from "@/lib/content";

/** Shows the uploaded photo when there is one, otherwise the built-in illustration. */
export default function ProductImage({
  item, media, priority = false,
}: { item: Pick<Product | Category, "art" | "name">; media?: ProductMedia; priority?: boolean }) {
  if (media?.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={media.image}
        alt={media.alt || item.name}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        width={1200}
        height={750}
      />
    );
  }
  return <Art kind={item.art} title={item.name} />;
}
