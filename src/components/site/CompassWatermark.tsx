export function CompassWatermark() {
  return (
    <div className="compass-watermark" aria-hidden="true">
      <span className="compass-ring compass-ring-outer" />
      <span className="compass-ring compass-ring-inner" />
      <span className="compass-axis compass-axis-horizontal" />
      <span className="compass-axis compass-axis-vertical" />
      <span className="compass-needle" />
      <span className="compass-point compass-point-n">N</span>
      <span className="compass-point compass-point-e">E</span>
      <span className="compass-point compass-point-s">S</span>
      <span className="compass-point compass-point-w">W</span>
    </div>
  );
}
