import { PROOF_CONTENT } from "../../lib/proof-content";

export function Founder() {
  return (
    <div className="founder">
      <span className="founder-mark" aria-hidden="true">
        SO
      </span>
      <div>
        <p>{PROOF_CONTENT.founder.name}</p>
        <small>Founder · Meridian Digital · Durban</small>
      </div>
    </div>
  );
}
