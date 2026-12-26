// Ring and trace endpoints share viewport coordinates at every aspect ratio.
// A phone dashboard can pass its shortcut ring (centre and diameter) so the
// electric ring encloses the icons instead of sitting inside them.
export function electricBackdropGeometry(width, height, focus) {
  const cx = focus ? focus.x : width / 2, cy = focus ? focus.y : height / 2;
  const radius = focus ? focus.size * .5 : Math.min(Math.min(width, height) * .2914, 319.6);
  const angles = width >= height ? [215, 145, -35, 35] : focus ? [242, 298, 118, 62] : [235, 305, 125, 55];
  const endpoints = angles.map(angle => ({x: cx + radius * Math.cos(angle * Math.PI / 180), y: cy + radius * Math.sin(angle * Math.PI / 180)}));
  const n = value => Number(value.toFixed(2));
  const paths = endpoints.map((end, index) => {
    const {x, y} = end;
    if (width >= height) {
      const left = index < 2, edge = left ? 0 : width, direction = left ? -1 : 1;
      const elbow = x + direction * Math.min(width * .075, 110);
      const row = y + (index % 2 ? 1 : -1) * Math.min(height * .07, 60);
      return `M${edge} ${n(row)}H${n(elbow + direction * 44)}L${n(elbow)} ${n(y)}H${n(x)}`;
    }
    if (focus) {
      // Phone dashboard: traces enter from the side edges above and below the
      // ring, then turn into it, echoing the desktop's horizontal circuits.
      const left = index % 2 === 0, edge = left ? 0 : width, side = left ? -1 : 1, vertical = index < 2 ? -1 : 1;
      const row = y + vertical * Math.min(height * .075, 64);
      const turn = x + side * Math.min(height * .075, 64) * .7;
      return `M${edge} ${n(row)}H${n(turn)}L${n(x)} ${n(y)}`;
    }
    const top = index < 2, edge = top ? 0 : height, direction = top ? -1 : 1;
    const elbow = y + direction * Math.min(height * .1, 90);
    const column = x + (index % 2 ? 1 : -1) * Math.min(width * .09, 44);
    return `M${n(column)} ${edge}V${n(elbow + direction * 28)}L${n(x)} ${n(elbow)}V${n(y)}`;
  });
  return {cx, cy, radius, endpoints, paths};
}

export function mountElectricBackdrop(host) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true'); svg.classList.add('electric-backdrop-art');
  const paths = document.createElementNS(ns, 'path'); paths.classList.add('circuit-traces');
  const particles = document.createElementNS(ns, 'path'); particles.classList.add('circuit-particles');
  const track = document.createElementNS(ns, 'circle'); track.classList.add('electric-ring-track');
  const halo = document.createElementNS(ns, 'circle'); halo.classList.add('electric-ring');
  halo.setAttribute('pathLength', '100'); halo.setAttribute('stroke-dasharray', '13 10 6 10 17 12 13 19');
  svg.append(paths, particles, track, halo); host.replaceChildren(svg);
  let drawn = '';
  const readFocus = () => {
    if (!host.hasAttribute('data-ring-focus')) return null;
    const value = name => parseFloat(host.style.getPropertyValue(name));
    const focus = {x: value('--mobile-ring-x'), y: value('--mobile-ring-y'), size: value('--mobile-ring-size')};
    return Object.values(focus).every(Number.isFinite) && focus.size > 0 ? focus : null;
  };
  const render = () => {
    const {width, height} = host.getBoundingClientRect();
    if (!width || !height) return;
    const focus = readFocus();
    const key = [width, height, focus?.x, focus?.y, focus?.size].map(value => value === undefined ? '' : Math.round(value)).join();
    if (key === drawn) return;
    drawn = key;
    const geometry = electricBackdropGeometry(width, height, focus);
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    paths.setAttribute('d', geometry.paths.join('')); particles.setAttribute('d', geometry.paths.join(''));
    for (const circle of [track, halo]) for (const [key,value] of Object.entries({cx:geometry.cx, cy:geometry.cy, r:geometry.radius})) circle.setAttribute(key, value);
  };
  const observer = new ResizeObserver(render); observer.observe(host); render();
  const focusObserver = new MutationObserver(render);
  focusObserver.observe(host, {attributes: true, attributeFilter: ['style', 'data-ring-focus']});
  return () => {observer.disconnect(); focusObserver.disconnect();};
}
