
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

export default function ClaudePage() {
  return (
    <div className="flex flex-col h-full items-center justify-center">
      <Card className="w-full max-w-lg text-center shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Acessar Claude.ai</CardTitle>
          <CardDescription>
            O Claude.ai não pode ser exibido diretamente aqui por restrições de segurança.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6">
            Para usar o Claude, clique no botão abaixo para abri-lo em uma nova aba do seu navegador. Você pode copiar e colar suas ideias entre as janelas.
          </p>
          <Button asChild size="lg">
            <a href="https://claude.ai" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-5 w-5" />
              Abrir Claude.ai
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
