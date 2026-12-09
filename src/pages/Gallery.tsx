import { albums } from "../data/gallery";
import { PageHeader, SectionLabel } from "../components/PageHeader";
import { PixelPanel } from "../components/pixels";

export function Gallery() {
  return (
    <>
      <PageHeader label="Gallery" title="Gallery">
        <p>Photos from our events. Albums are added after each activity.</p>
      </PageHeader>

      <section className="wrap section">
        <SectionLabel index={1} total={1} label="Albums" />
        <div className="grid-3">
          {albums.map((a, i) => (
            <article key={a.title} className={`shot reveal${i % 3 ? ` d${i % 3}` : ""}`} tabIndex={0}>
              <div className="shot-art">
                <PixelPanel label="Photos coming soon" seed={a.title.length + i * 3} />
              </div>
              <div className="shot-veil" aria-hidden="true">
                <p>{a.caption}</p>
              </div>
              <h3 className="shot-title">{a.title}</h3>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
