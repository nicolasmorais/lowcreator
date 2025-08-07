
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ExternalLink, Bot, Clapperboard, BrainCircuit } from "lucide-react";

const tools = [
  {
    name: "ChatGPT",
    description: "Ideal para geração de texto, brainstorming e conversas complexas.",
    href: "https://chat.openai.com/",
    icon: <Bot className="h-8 w-8" />
  },
  {
    name: "Claude.ai",
    description: "Ótimo para análise de documentos, escrita criativa e sumarização.",
    href: "https://claude.ai/",
    icon: <BrainCircuit className="h-8 w-8" />
  },
  {
    name: "InVideo AI",
    description: "Crie vídeos a partir de comandos de texto de forma rápida e intuitiva.",
    href: "https://invideo.io/ai/",
    icon: <Clapperboard className="h-8 w-8" />
  },
]

export default function FerramentasIaPage() {
  return (
    <div className="space-y-8">
       <header>
        <h1 className="text-4xl font-headline tracking-tight">Ferramentas de IA</h1>
        <p className="text-muted-foreground mt-2">
          Acesse rapidamente as melhores ferramentas de inteligência artificial para potencializar sua criação de conteúdo.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(tool => (
            <Card key={tool.name} className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-3">
                        {tool.icon}
                    </div>
                    <CardTitle className="text-2xl font-headline">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                        {tool.description}
                    </p>
                </CardContent>
                <CardFooter>
                    <Button asChild size="lg" className="w-full">
                        <a href={tool.href} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-5 w-5" />
                        Abrir {tool.name}
                        </a>
                    </Button>
                </CardFooter>
            </Card>
        ))}
      </div>

       <Card className="bg-muted/50 border-dashed">
            <CardHeader>
                <CardTitle>Por que usar links externos?</CardTitle>
                <CardDescription>
                   Plataformas como Claude e ChatGPT implementam medidas de segurança que impedem sua exibição em iframes dentro de outros sites. A abordagem de links externos garante que você use a versão oficial e mais segura de cada ferramenta, sem riscos de instabilidade ou problemas de segurança.
                </CardDescription>
            </CardHeader>
        </Card>
    </div>
  );
}
