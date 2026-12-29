import { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import { mountShield } from "./shieldScene";

export function ShieldWorld() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (layer.current) return mountShield(layer.current);
  }, []);
  return (
    <>
      <div className="shield-world" aria-hidden="true" ref={layer}>
        <div className="shield-frame">
          <div className="azimuth">
            <i />
            <i />
          </div>
          <div className="shield-ground" />
          <img src="/logo-mark.png" alt="" width="202" height="311" className="shield-backup" />
          <canvas width="880" height="880" />
        </div>
      </div>
      <button className="motion-switch" type="button" aria-label="Pause animations">
        <Pause size={15} aria-hidden="true" />
        <Play size={15} aria-hidden="true" />
      </button>
    </>
  );
}
