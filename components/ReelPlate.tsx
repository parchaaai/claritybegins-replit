// A vertical plate where a collaborator Reel will sit. Until a Reel is approved, it says so plainly.
export function ReelPlate({ title, field, note }: { title: string; field: string; note?: string }) {
  return (
    <figure className="reel">
      <div className="reel__frame plate">
        <span className="reel__field small">{field}</span>
        <span className="reel__title">{title}</span>
        <span className="reel__play" aria-hidden="true">▶</span>
      </div>
      <figcaption className="caption">
        <span>{note || "Practitioner Reel slot. Placed once the Reel is approved."}</span>
      </figcaption>
    </figure>
  );
}
