'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateEbookAction } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, Copy, Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';

// Define the initial state to match the expected structure
const initialState = {
  success: false,
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Gerando...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Gerar Ebook
        </>
      )}
    </Button>
  );
}

export default function EbookGeneratorPage() {
  // useActionState handles the form state updates
  const [state, formAction] = useActionState(generateEbookAction, initialState);
  const { toast } = useToast();

  const handleCopyToClipboard = () => {
    if (state.data?.content) {
      navigator.clipboard.writeText(state.data.content);
      toast({
        title: 'Copiado!',
        description: 'O conteúdo do ebook foi copiado para a área de transferência.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-headline tracking-tight">Gerador de Ebooks com IA</h1>
        <p className="text-muted-foreground mt-2">
          Descreva sua ideia e deixe a inteligência artificial criar o conteúdo base para seu próximo ebook.
        </p>
      </header>
      
      <Card className="shadow-lg">
        {/* The form now correctly uses the formAction from useActionState */}
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Descrição da Ideia</CardTitle>
            <CardDescription>
              Seja o mais detalhado possível para um resultado melhor. Inclua o público-alvo, tópicos principais e o tom desejado.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
              <Label htmlFor="description" className="sr-only">Descrição</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Ex: Um ebook para iniciantes em marketing digital, focado em estratégias de redes sociais para pequenos negócios..."
                rows={6}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {/* Display the detailed error message from the action */}
      {state.error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Erro na Geração</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      
      {/* Display the generated content on success */}
      {state.success && state.data?.content && (
        <Card className="shadow-lg animate-in fade-in-50">
          <CardHeader>
              <CardTitle>Conteúdo Gerado</CardTitle>
              <CardDescription>Revise e copie o conteúdo abaixo.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] w-full rounded-md border p-4 bg-muted/50">
                <pre className="whitespace-pre-wrap font-body text-base">
                {state.data.content}
                </pre>
            </ScrollArea>
          </CardContent>
          <CardFooter className="flex justify-end">
             <Button variant="outline" onClick={handleCopyToClipboard}>
              <Copy className="mr-2 h-4 w-4" />
              Copiar Texto
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
