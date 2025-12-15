'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getSeoSuggestions } from '../actions';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {
  seoImprovements: null,
  error: null,
};

function SubmitButton({ dictionary }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto" style={{backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))"}}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {dictionary.button_loading}
        </>
      ) : (
        <>
         <Sparkles className="mr-2 h-4 w-4" />
         {dictionary.button_text}
        </>
      )}
    </Button>
  );
}

export function SeoAnalyzerClient({ dictionary }) {
  const [state, formAction] = useFormState(getSeoSuggestions, initialState);

  return (
    <>
      <form action={formAction} className="space-y-4">
        <Textarea name="blogContent" placeholder={dictionary.placeholder} rows={15} required className="text-base"/>
        <div className="flex justify-end">
          <SubmitButton dictionary={dictionary} />
        </div>
      </form>
      
      {state.error && (
        <Alert variant="destructive" className="mt-8">
          <AlertTitle>{dictionary.error_title}</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.seoImprovements && (
        <Card className="mt-8 animate-fade-in-up">
          <CardHeader>
            <CardTitle className="flex items-center">
             <Sparkles className="mr-2 h-5 w-5 text-accent" />
             {dictionary.results_title}
            </CardTitle>
            <CardDescription>{dictionary.results_subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-blue dark:prose-invert max-w-none whitespace-pre-wrap rounded-md border bg-secondary/50 p-4 font-mono text-sm">
                {state.seoImprovements}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
