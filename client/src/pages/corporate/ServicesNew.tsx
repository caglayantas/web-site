import ServiceGrid from "@/components/ServiceGrid";
import { usePageData, usePageMetadata, PageFrame, CorporateHero } from "./pageShared";

export default function ServicesNew() {
  usePageMetadata(
    "/hizmetler",
    "Hizmetler | Perla Marine Tekne ve Yat Bakım-Onarım",
    "Perla Marine’in kompozit, marin elektrik, elektronik, mekanik tesisat, motor-tahrik-dümen ve özel tekne çözümlerini inceleyin.",
    "Services | Perla Marine Boat & Yacht Maintenance and Repair",
    "Explore Perla Marine's composite, marine electrical, electronics, mechanical, propulsion-steering, and boat-specific solutions."
  );

  return (
    <PageFrame>
      <CorporateHero data={usePageData().services} />

      <section className="corporate-section">
        <ServiceGrid expanded />
      </section>
    </PageFrame>
  );
}

