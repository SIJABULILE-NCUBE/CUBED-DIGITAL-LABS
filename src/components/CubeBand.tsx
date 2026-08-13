/**
 * Full-width hero band. Rendered as a direct child of the hero section (which
 * spans the viewport) so it needs no negative-margin breakout tricks — those
 * were what kept leaving a gap on the right and pushing the cube off centre.
 */
export default function CubeBand() {
  return <div className="cube-band" role="img" aria-label="Cubed Digital Labs logo" />;
}
