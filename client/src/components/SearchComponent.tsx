"use client";

import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "lucide-react";

interface Location {
  id: string;
  name: string;
  type: string;
  floor: number;
  x: number;
  y: number;
}

interface SearchComponentProps {
  onLocationSelect: (location: Location) => void;
  selectedType?: string;
  onTypeChange?: (type: string) => void;
}

export default function SearchComponent({
  onLocationSelect,
  selectedType,
  onTypeChange,
}: SearchComponentProps) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for now - replace with API call when backend is ready
  const mockLocations: Location[] = [
    {
      id: "3:3-401",
      name: "Salón 401",
      type: "classroom",
      floor: 3,
      x: 146.884,
      y: 323.232,
    },
    {
      id: "3:3-402",
      name: "Salón 402",
      type: "classroom",
      floor: 3,
      x: 178.524,
      y: 323.232,
    },
    {
      id: "3:3-403",
      name: "Salón 403",
      type: "classroom",
      floor: 3,
      x: 115.872,
      y: 323.232,
    },
    {
      id: "3:UMA-10",
      name: "UMA-10",
      type: "office",
      floor: 3,
      x: 226.09,
      y: 286.354,
    },
    {
      id: "3:UMA-11",
      name: "UMA-11",
      type: "office",
      floor: 3,
      x: 297.753,
      y: 306.05,
    },
    {
      id: "3:UMA-12",
      name: "UMA-12",
      type: "office",
      floor: 3,
      x: 226.09,
      y: 198.625,
    },
    {
      id: "3:CDC",
      name: "CDC",
      type: "office",
      floor: 3,
      x: 259.826,
      y: 358.855,
    },
    {
      id: "3:CE",
      name: "Centro de Estudiantes",
      type: "office",
      floor: 3,
      x: 297.753,
      y: 282.582,
    },
    {
      id: "3:baño1",
      name: "Baño 1",
      type: "bathroom",
      floor: 3,
      x: 22.208,
      y: 275.945,
    },
    {
      id: "3:baño2",
      name: "Baño 2",
      type: "bathroom",
      floor: 3,
      x: 185.057,
      y: 198.625,
    },
    {
      id: "3:baño3",
      name: "Baño 3",
      type: "bathroom",
      floor: 3,
      x: 346.156,
      y: 227.518,
    },
  ];

  useEffect(() => {
    // For now, use mock data. Later replace with:
    // fetchLocations().then(setLocations);
    setLocations(mockLocations);
  }, []);

  const filteredLocations = useMemo(() => {
    let filtered = locations;

    // Filter by type
    if (selectedType) {
      const typeMap: Record<string, string> = {
        Oficinas: "office",
        Salones: "classroom",
        Laboratorios: "laboratory",
        Baños: "bathroom",
      };
      const backendType = typeMap[selectedType];
      if (backendType) {
        filtered = filtered.filter((loc) => loc.type === backendType);
      }
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (loc) =>
          loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          loc.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [locations, selectedType, searchTerm]);

  const handleTypeSelect = (type: string) => {
    onTypeChange?.(selectedType === type ? "" : type);
  };

  const getTypeDisplayName = (type: string): string => {
    const typeMap: Record<string, string> = {
      office: "Oficina",
      classroom: "Salón",
      laboratory: "Laboratorio",
      bathroom: "Baño",
    };
    return typeMap[type] || type;
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 size-4" />
        <Input
          placeholder="Buscar ubicación..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Type Filter Buttons */}
      <div className="flex gap-2 flex-wrap">
        {["Oficinas", "Salones", "Laboratorios", "Baños"].map((type) => (
          <Button
            key={type}
            variant={selectedType === type ? "default" : "outline"}
            size="sm"
            onClick={() => handleTypeSelect(type)}
          >
            {type}
          </Button>
        ))}
      </div>

      {/* Results List */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {filteredLocations.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            {searchTerm || selectedType
              ? "No se encontraron ubicaciones"
              : "Busca una ubicación"}
          </p>
        ) : (
          filteredLocations.map((location) => (
            <div
              key={location.id}
              className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => onLocationSelect(location)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{location.name}</p>
                  <p className="text-xs text-gray-500">
                    {getTypeDisplayName(location.type)} • Piso {location.floor}
                  </p>
                </div>
                <div className="text-xs text-gray-400">
                  #{location.id.split(":")[1]}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
