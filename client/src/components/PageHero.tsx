/** Plain page header: what this page is, in one line. No stock imagery. */
type PageHeroProps = { eyebrow: string; title: string; intro: string };

export default function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  return (
    <section className="page-head">
      <div className="page-head__inner">
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
