import CollectionPage from "../../../components/client/CollectionPage";

export default function GiftSetsPage() {
  return (
    <CollectionPage
      eyebrow="Curated Gifting & Accessories"
      title="Gift Sets & Lifestyle"
      subtitle="Hand-wrapped keepsake coffrets, travertine candle trays, and wick-care accessories for weddings, Eid, and housewarmings."
      bannerKey="giftsHeroBgImage"
      defaultBannerImage="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1800&q=85"
      categoryFilterIds={["gifts-accessories", "lifestyle-decor"]}
      categoryLabel="Gift Sets"
    />
  );
}
