"use client";

import { useState, useCallback, useMemo } from "react";
import { findRoute, Position, RouteResponse } from "@/lib/api";

interface MapComponentProps {
  onRouteFound?: (route: RouteResponse) => void;
  onError?: (error: string) => void;
}

export default function MapComponent({
  onRouteFound,
  onError,
}: MapComponentProps) {
  const [startPoint, setStartPoint] = useState<Position | null>(null);
  const [endPoint, setEndPoint] = useState<Position | null>(null);
  const [currentRoute, setCurrentRoute] = useState<RouteResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleMapClick = useCallback(
    (event: React.MouseEvent<SVGElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 500; // Assuming 500px map width
      const y = ((event.clientY - rect.top) / rect.height) * 400; // Assuming 400px map height

      const position: Position = { x, y, floor: 3 }; // Default to floor 3

      if (!startPoint) {
        setStartPoint(position);
      } else if (!endPoint) {
        setEndPoint(position);
      } else {
        // Reset and start over
        setStartPoint(position);
        setEndPoint(null);
        setCurrentRoute(null);
      }
    },
    [startPoint, endPoint]
  );

  const calculateRoute = useCallback(async () => {
    if (!startPoint || !endPoint) return;

    console.log("Calculating route from:", startPoint, "to:", endPoint);
    setIsLoading(true);
    try {
      const route = await findRoute(startPoint, endPoint);
      console.log("Route found:", route);
      setCurrentRoute(route);
      onRouteFound?.(route);
    } catch (error) {
      console.error("Route calculation error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to calculate route";
      onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [startPoint, endPoint, onRouteFound, onError]);

  const clearRoute = useCallback(() => {
    setStartPoint(null);
    setEndPoint(null);
    setCurrentRoute(null);
  }, []);

  // Trigger route calculation when both points are set
  if (startPoint && endPoint && !currentRoute && !isLoading) {
    calculateRoute();
  }

  return (
    <div className="relative w-full h-full">
      {/* Debug info */}
      <div className="absolute top-2 left-2 bg-white p-2 rounded text-xs z-10">
        <div>
          API: {process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"}
        </div>
        <div>
          Start:{" "}
          {startPoint
            ? `(${startPoint.x.toFixed(1)}, ${startPoint.y.toFixed(1)})`
            : "None"}
        </div>
        <div>
          End:{" "}
          {endPoint
            ? `(${endPoint.x.toFixed(1)}, ${endPoint.y.toFixed(1)})`
            : "None"}
        </div>
        <div>Loading: {isLoading ? "Yes" : "No"}</div>
      </div>

      <svg
        viewBox="0 0 500 400"
        className="w-full h-full border border-gray-300 cursor-crosshair"
        onClick={handleMapClick}
      >
        {/* Background */}
        <rect width="500" height="400" fill="#f8f9fa" />

        {/* Grid lines for reference */}
        <defs>
          <pattern
            id="grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#e9ecef"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="500" height="400" fill="url(#grid)" />

        {/* Auto-generated map for Piso 3 using graph data */}
        {(() => {
          const floor = (floors as any[]).find((f) => f.floor === 3);
          if (!floor) return null;

          const nodes: Array<{
            id: string;
            x: number;
            y: number;
            neighbors: string[];
          }> = floor.nodes || [];

          // Build quick lookup
          const byId = new Map(nodes.map((n) => [n.id, n]));
          // Build unique edge list
          const edgeKeys = new Set<string>();
          const edges: Array<[number, number, number, number]> = [];
          for (const n of nodes) {
            for (const m of n.neighbors || []) {
              if (!byId.has(m)) continue;
              const a = n.id < m ? n.id : m;
              const b = n.id < m ? m : n.id;
              const key = `${a}|${b}`;
              if (edgeKeys.has(key)) continue;
              edgeKeys.add(key);
              const nb = byId.get(m)!;
              edges.push([n.x, n.y, nb.x, nb.y]);
            }
          }

          return (
            <g>
              {/* Edges (corridors) */}
              {edges.map(([x1, y1, x2, y2], i) => (
                <line
                  key={`e-${i}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#cbd5e1"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              ))}

              {/* Nodes */}
              {nodes.map((n) => (
                <g key={`n-${n.id}`}>
                  <circle cx={n.x} cy={n.y} r={2.5} fill="#64748b" />
                </g>
              ))}
            </g>
          );
        })()}

        {/* Display current route if available */}
        {currentRoute && currentRoute.svgPerFloor["3"] && (
          <g
            dangerouslySetInnerHTML={{ __html: currentRoute.svgPerFloor["3"] }}
          />
        )}

        {/* Start point marker */}
        {startPoint && (
          <circle
            cx={startPoint.x}
            cy={startPoint.y}
            r="6"
            fill="#22c55e"
            stroke="#16a34a"
            strokeWidth="2"
          />
        )}

        {/* End point marker */}
        {endPoint && (
          <circle
            cx={endPoint.x}
            cy={endPoint.y}
            r="6"
            fill="#ef4444"
            stroke="#dc2626"
            strokeWidth="2"
          />
        )}

        {/* Loading indicator */}
        {isLoading && (
          <text
            x="250"
            y="200"
            textAnchor="middle"
            fontSize="14"
            fill="#6366f1"
          >
            Calculating route...
          </text>
        )}
      </svg>

      {/* Control panel */}
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md">
        <div className="text-sm space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Start: {startPoint ? "Set" : "Click to set"}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>End: {endPoint ? "Set" : "Click to set"}</span>
          </div>
          {(startPoint || endPoint) && (
            <button
              onClick={clearRoute}
              className="w-full px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
