import CollectionPage from "../../../components/client/CollectionPage";

export default function CarAromatherapyPage() {
  return (
    <CollectionPage
      eyebrow="Fragrance On The Move"
      title="Car Aromatherapy"
      subtitle="Refined hanging diffusers and pure botanical oil blends crafted to keep every drive calm and invigorating."
      bannerKey="carHeroBgImage"
      defaultBannerImage="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1800&q=85"
      categoryFilterIds={["diffusers-oils"]}
      categoryLabel="Car Aromatherapy"
    />
  );
}
