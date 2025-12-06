"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Etwas ist schiefgelaufen</CardTitle>
          <CardDescription>
            Ein Fehler ist aufgetreten. Bitte versuche es erneut.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error.digest && (
            <p className="text-sm text-muted-foreground">
              Fehler-ID: {error.digest}
            </p>
          )}
          <div className="flex gap-2">
            <Button onClick={reset}>Erneut versuchen</Button>
            <Button variant="outline" onClick={() => (window.location.href = "/")}>
              Zur Startseite
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

