import CollectionPage from "../../../components/client/CollectionPage";

export default function ReedDiffusersPage() {
  return (
    <CollectionPage
      eyebrow="Continuous Ambient Scenting"
      title="Reed Diffusers & Room Mists"
      subtitle="Flame-free apothecary reed diffusers and linen sprays designed for effortless 24/7 home fragrance."
      bannerKey="diffusersHeroBgImage"
      defaultBannerImage="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1800&q=85"
      categoryFilterIds={["diffusers-oils", "home-fragrance"]}
      categoryLabel="Reed Diffusers"
    />
  );
}
