import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Next.js 16 Starter Template
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Ein vollständiges, produktionsreifes Starter-Template mit Next.js 16, Supabase,
            shadcn/ui, Framer Motion und mehr.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Features</CardTitle>
              <CardDescription>Was ist enthalten?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <ul className="list-disc space-y-1 pl-5 text-sm">
                <li>Next.js 16 mit Turbopack</li>
                <li>Supabase (Database + Auth)</li>
                <li>shadcn/ui Komponenten</li>
                <li>Framer Motion Animationen</li>
                <li>Dark/Light Mode</li>
                <li>TypeScript Strict Mode</li>
                <li>Form Validation mit Zod</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Start</CardTitle>
              <CardDescription>Loslegen in wenigen Schritten</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  1. ENV-Variablen konfigurieren
                </p>
                <p className="text-sm text-muted-foreground">
                  2. Supabase Projekt erstellen
                </p>
                <p className="text-sm text-muted-foreground">
                  3. Entwicklung starten
                </p>
              </div>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/login">Anmelden</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/register">Registrieren</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
