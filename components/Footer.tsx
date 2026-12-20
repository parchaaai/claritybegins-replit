import { L } from "./L";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <p className="foot__line">
            Explore first. Understand deeply. <em>Commit consciously.</em>
          </p>
          <div>
            <h4>The loop</h4>
            <L to="/discover">Discover</L>
            <L to="/careers">Explore careers</L>
            <L to="/try">Try a Career</L>
            <L to="/decide">Decide</L>
          </div>
          <div>
            <h4>Yours</h4>
            <L to="/my-clarity">My Clarity</L>
            <L to="/compare">Compare</L>
          </div>
          <div>
            <h4>ClarityBegins</h4>
            <L to="/schools">Schools & Colleges</L>
            <L to="/mentors">Become a Mentor</L>
            <L to="/why">Why ClarityBegins</L>
          </div>
        </div>
        <div className="foot__legal">
          <span>© {new Date().getFullYear()} ClarityBegins LLP</span>
          <span>Private preview. Not the live site.</span>
        </div>
      </div>
    </footer>
  );
}
