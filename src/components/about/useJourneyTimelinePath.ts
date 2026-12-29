import { useEffect, useState, type RefObject } from "react";

type Point = { x: number; y: number };

function makeTimelineMask(width: number, height: number, nodes: Point[]) {
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const points = [
    { x: first.x, y: 0 },
    ...nodes,
    { x: last.x, y: height },
  ];
  const centeredRail = first.x > width * 0.25;
  const amplitude = centeredRail ? Math.min(92, width * 0.075) : Math.min(10, first.x * 0.5);
  const slopes = points.map((_, index) => {
    if (index === 0 || index === points.length - 1) return 0;
    const distance = (points[index + 1].y - points[index - 1].y) / 2;
    return (index % 2 === 0 ? -1 : 1) * Math.min(1.4, (3 * amplitude) / Math.max(1, distance));
  });

  let path = `M ${first.x} 0`;
  for (let index = 1; index < points.length; index++) {
    const start = points[index - 1];
    const end = points[index];
    const third = (end.y - start.y) / 3;
    path += ` C ${start.x + slopes[index - 1] * third} ${start.y + third}, ${end.x - slopes[index] * third} ${end.y - third}, ${end.x} ${end.y}`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><path d="${path}" fill="none" stroke="black" stroke-width="5" stroke-linecap="round"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function useJourneyTimelinePath(listRef: RefObject<HTMLOListElement | null>) {
  const [mask, setMask] = useState<string>();

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () => {
      const bounds = list.getBoundingClientRect();
      const nodes = Array.from(list.children, (item) => {
        const node = item.firstElementChild?.getBoundingClientRect();
        return node ? {
          x: node.left + node.width / 2 - bounds.left,
          y: node.top + node.height / 2 - bounds.top,
        } : null;
      }).filter((node): node is Point => node !== null);

      if (bounds.width && bounds.height && nodes.length > 1) {
        setMask(makeTimelineMask(bounds.width, bounds.height, nodes));
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    Array.from(list.children).forEach((item) => observer.observe(item));
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [listRef]);

  return mask;
}
