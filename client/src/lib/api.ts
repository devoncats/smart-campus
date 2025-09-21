const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export interface Position {
  x: number;
  y: number;
  floor: number;
}

export interface RouteResponse {
  path: string[];
  svgPerFloor: Record<string, string>;
}

export interface RouteRequest {
  start: Position;
  end: Position;
}

export async function findRoute(
  start: Position,
  end: Position
): Promise<RouteResponse> {
  console.log("API: Making route request to:", `${API_BASE_URL}/api/route`);
  console.log("API: Request payload:", { start, end });

  const response = await fetch(`${API_BASE_URL}/api/route`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ start, end }),
  });

  console.log("API: Response status:", response.status);

  if (!response.ok) {
    const errorText = await response.text();
    console.error("API: Error response:", errorText);
    throw new Error(`Failed to find route: ${response.statusText}`);
  }

  const result = await response.json();
  console.log("API: Success response:", result);
  return result;
}

// Function to get all available locations from the backend
export async function getLocations(): Promise<
  Array<{ id: string; name: string; type: string; floor: number }>
> {
  // TODO: Add this endpoint to backend
  const response = await fetch(`${API_BASE_URL}/api/locations`);

  if (!response.ok) {
    throw new Error(`Failed to get locations: ${response.statusText}`);
  }

  return response.json();
}
