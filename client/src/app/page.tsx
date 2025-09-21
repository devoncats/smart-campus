"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import MapComponent from "@/components/MapComponent";
import SearchComponent from "@/components/SearchComponent";
import { RouteResponse, Position } from "@/lib/api";

interface Location {
  id: string;
  name: string;
  type: string;
  floor: number;
  x: number;
  y: number;
}

export default function HomePage() {
  const [currentRoute, setCurrentRoute] = useState<RouteResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null
  );
  const [selectedType, setSelectedType] = useState<string>("");
  const [mapRef, setMapRef] = useState<any>(null);

  const handleRouteFound = (route: RouteResponse) => {
    setCurrentRoute(route);
    setError(null);
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setCurrentRoute(null);
  };

  const handleLocationSelect = (location: Location) => {
    setSelectedLocation(location);
    // You can extend this to automatically set the location as start/end point
    console.log("Selected location:", location);
  };

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
  };

  return (
    <main className="h-screen flex flex-col">
      {/* Map Container */}
      <div className="flex-1 relative">
        <MapComponent onRouteFound={handleRouteFound} onError={handleError} />

        {/* Search Interface Overlay */}
        <div className="absolute top-4 right-4 w-80">
          <Sheet>
            <SheetTrigger asChild>
              <Button className="w-full justify-start" variant="outline">
                <SearchIcon className="size-4 mr-2" />
                {selectedLocation
                  ? selectedLocation.name
                  : "Buscar ubicación..."}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>Buscar ubicación</SheetTitle>
                <SheetDescription>
                  Encuentra salones, oficinas y laboratorios
                </SheetDescription>
              </SheetHeader>

              <div className="mt-4">
                <SearchComponent
                  onLocationSelect={handleLocationSelect}
                  selectedType={selectedType}
                  onTypeChange={handleTypeChange}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Status Messages */}
          {error && (
            <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {currentRoute && (
            <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-600">
                Ruta encontrada con {currentRoute.path.length} puntos
              </p>
            </div>
          )}

          {selectedLocation && (
            <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-600">
                Ubicación seleccionada: {selectedLocation.name}
              </p>
              <p className="text-xs text-blue-500">
                Piso {selectedLocation.floor} • Coordenadas: (
                {selectedLocation.x.toFixed(1)}, {selectedLocation.y.toFixed(1)}
                )
              </p>
            </div>
          )}
        </div>

        {/* Quick action buttons */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <Button variant="outline" size="sm">
            Mi ubicación
          </Button>
          <Button variant="outline" size="sm">
            Piso 2
          </Button>
          <Button variant="default" size="sm">
            Piso 3
          </Button>
        </div>
      </div>
    </main>
  );
}
