import CollectionPage from "../../../components/client/CollectionPage";

export default function ShopAllPage() {
  return (
    <CollectionPage
      eyebrow="The Complete Atelier"
      title="Shop All Collections"
      subtitle="Explore our full range of hand-poured scented candles, floral blends, reed diffusers, car aromatherapy, and bespoke gift coffrets."
      bannerKey="shopHeroBgImage"
      defaultBannerImage="https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1800&q=85"
      categoryLabel="ripples.pk"
      showCategoryFilters={true}
    />
  );
}
