"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function TestPage() {
  const [locations, setLocations] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:3001/api/locations");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      setLocations(data);
      console.log("API Response:", data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const testRoute = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:3001/api/route", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start: { x: 22.208, y: 306.05, floor: 3 },
          end: { x: 146.884, y: 323.232, floor: 3 },
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Route Response:", data);
      alert("Route found! Check console for details.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      console.error("Route Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Test Page</h1>

      <div className="space-y-4">
        <Button onClick={testAPI} disabled={loading}>
          {loading ? "Loading..." : "Test Locations API"}
        </Button>

        <Button onClick={testRoute} disabled={loading}>
          {loading ? "Loading..." : "Test Route API"}
        </Button>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded">
            <p className="text-red-600">Error: {error}</p>
          </div>
        )}

        {locations.length > 0 && (
          <div className="p-4 bg-green-50 border border-green-200 rounded">
            <p className="text-green-600">
              Locations loaded: {locations.length} items
            </p>
            <pre className="text-xs mt-2 overflow-auto max-h-40">
              {JSON.stringify(locations.slice(0, 3), null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
