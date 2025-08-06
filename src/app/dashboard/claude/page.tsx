
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ClaudePage() {
  return (
    <div className="h-full flex flex-col">
      <header className="mb-6">
        <h1 className="text-4xl font-headline tracking-tight">Navegador Claude</h1>
        <p className="text-muted-foreground">
          Use o Claude.ai diretamente daqui para pesquisar e gerar ideias.
        </p>
      </header>
      <Card className="flex-1 w-full shadow-lg flex flex-col">
        <CardContent className="p-2 flex-1">
          <iframe
            src="https://claude.ai"
            className="w-full h-full border-0 rounded-md"
            title="Claude AI"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          ></iframe>
        </CardContent>
      </Card>
    </div>
  );
}
