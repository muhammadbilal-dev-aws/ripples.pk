import CollectionPage from "../../../components/client/CollectionPage";

export default function ScentedCandlesPage() {
  return (
    <CollectionPage
      eyebrow="Small-Batch Soy & Coconut Wax"
      title="Scented Candles"
      subtitle="Clean-burning botanical candles infused with fine perfume oils for an effortless, lingering room throw."
      bannerKey="candlesHeroBgImage"
      defaultBannerImage="https://images.unsplash.com/photo-1608181831718-c9ffd868514e?auto=format&fit=crop&w=1800&q=85"
      categoryFilterIds={["scented-candles"]}
      categoryLabel="Scented Candles"
    />
  );
}
