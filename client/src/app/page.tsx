import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ClockIcon, SearchIcon, XIcon } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
export default function HomePage() {
  return (
    <main className="p-4">
      <Image
        src="/placeholder-map.png"
        alt="Mapa de la universidad"
        height={1000}
        width={1000}
        className="pointer-events-none absolute top-0 left-0 -z-10 h-full w-full object-cover"
      />
      <section className="flex flex-col items-center justify-center gap-2">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="w-full max-w-md justify-start" variant="outline">
              <SearchIcon className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="h-screen p-4">
            <SheetTitle className="sr-only">Test</SheetTitle>
            <div className="relative w-full">
              <SheetClose className="absolute left-2 top-1/2 -translate-y-1/2">
                <XIcon className="size-4" />
              </SheetClose>
              <Input className="pl-8" placeholder="Busca aquí..." />
            </div>

            <div className="flex gap-2 w-full">
              <Button className="flex-1">Oficinas</Button>
              <Button className="flex-1">Salones</Button>
              <Button className="flex-1">Laboratorios</Button>
            </div>

            <div className="grid gap-4">
              <h4>Busquedas recientes</h4>

              <ul>
                <li className="flex items-center gap-8 [&:not(:last-child)]:border-b py-2">
                  <ClockIcon />
                  <p className="flex flex-col">
                    <span>Laboratorio de computo IV</span>
                    <span className="text-sm text-muted-foreground">
                      Edificio 3 - Piso 3
                    </span>
                  </p>
                </li>

                <li className="flex items-center gap-8 [&:not(:last-child)]:border-b py-2">
                  <ClockIcon />
                  <p className="flex flex-col">
                    <span>Laboratorio de computo II</span>
                    <span className="text-sm text-muted-foreground">
                      Edificio 3 - Piso 3
                    </span>
                  </p>
                </li>

                <li className="flex items-center gap-8 [&:not(:last-child)]:border-b py-2">
                  <ClockIcon />
                  <p className="flex flex-col">
                    <span>Laboratorio de computo V</span>
                    <span className="text-sm text-muted-foreground">
                      Edificio 3 - Piso 3
                    </span>
                  </p>
                </li>
              </ul>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex gap-2 w-full">
          <Button className="flex-1">Oficinas</Button>
          <Button className="flex-1">Salones</Button>
          <Button className="flex-1">Laboratorios</Button>
        </div>
      </section>
    </main>
  );
}
