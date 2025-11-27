import { Point } from '../types';

/**
 * Calculates distance between two points
 */
export const getDistance = (p1: Point, p2: Point): number => {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Calculates the shortest distance from a point (p) to a line segment (v to w)
 */
export const distToSegment = (p: Point, v: Point, w: Point): number => {
  const l2 = getDistance(v, w) ** 2;
  if (l2 === 0) return getDistance(p, v);
  
  let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  
  const projection: Point = {
    x: v.x + t * (w.x - v.x),
    y: v.y + t * (w.y - v.y)
  };
  
  return getDistance(p, projection);
};

/**
 * Checks if a point is within the allowed radius of any segment in the path
 */
export const isPointOnPath = (point: Point, pathNodes: Point[], tolerance: number): boolean => {
  for (let i = 0; i < pathNodes.length - 1; i++) {
    const start = pathNodes[i];
    const end = pathNodes[i + 1];
    const distance = distToSegment(point, start, end);
    if (distance <= tolerance) {
      return true;
    }
  }
  return false;
};