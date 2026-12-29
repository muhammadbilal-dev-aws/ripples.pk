import CollectionPage from "../../../components/client/CollectionPage";

export default function FloralCandlesPage() {
  return (
    <CollectionPage
      eyebrow="Botanical & Petal Infusions"
      title="Floral Candles"
      subtitle="Delicate Damask rose, motia jasmine, neroli blossom, and white tea compositions inspired by sunlit gardens."
      bannerKey="floralHeroBgImage"
      defaultBannerImage="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1800&q=85"
      categoryFilterIds={["scented-candles", "home-fragrance"]}
      categoryLabel="Floral Candles"
    />
  );
}
