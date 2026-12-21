// How we know: every fact that matters carries its source, a date and a verification state.
export function Evidence({ state, checked, sources }: { state: string; checked?: string; sources?: string }) {
  const urls = (sources || "").match(/https?:\/\/[^\s;,)]+/g) || [];
  return (
    <aside className="evidence">
      <p className="label">How we know</p>
      <p>{state}</p>
      {checked && <p className="small">Checked: {checked}</p>}
      {urls.length > 0 && (
        <ul>
          {urls.slice(0, 4).map((u) => (
            <li key={u}>
              <a href={u} target="_blank" rel="noreferrer" className="textlink small">
                {new URL(u).hostname.replace(/^www\./, "")}
              </a>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
