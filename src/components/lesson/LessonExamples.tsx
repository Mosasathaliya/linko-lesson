
"use client";

import type { FC } from 'react';
import type { LessonExample } from '@/types/lesson';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface LessonExamplesProps {
  examples: LessonExample[];
}

const LessonExamples: FC<LessonExamplesProps> = ({ examples }) => {
  if (!examples || examples.length === 0) {
    return null;
  }

  const getKeywordsForHint = (text: string): string => {
    // Basic keyword extraction: take first 2-3 nouns/verbs or simple split
    const words = text.toLowerCase().replace(/[^a-z0-9\s]/gi, '').split(/\s+/);
    const commonWords = new Set(['the', 'a', 'is', 'an', 'on', 'in', 'at', 'to', 'and', 'of', 'it', 'for']);
    const keywords = words.filter(word => !commonWords.has(word) && word.length > 2);
    return keywords.slice(0, 2).join(' ');
  };


  return (
    <Card className="mb-6 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl">
          <Lightbulb className="mr-2 h-6 w-6 text-primary" />
          Examples (أمثلة)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
          {examples.map((example, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg hover:no-underline">
                Example {index + 1}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 p-2">
                  {example.imageUrl ? (
                    <div className="my-3 rounded-md overflow-hidden border border-border shadow-md">
                      <Image
                        src={example.imageUrl}
                        alt={`Illustration for: ${example.english}`}
                        width={400}
                        height={250}
                        className="object-cover w-full"
                        data-ai-hint={getKeywordsForHint(example.english)}
                      />
                    </div>
                  ) : example.imagePrompt && example.imagePrompt !== "error loading" ? ( // Only show placeholder if prompt was intended
                    <div className="my-3 rounded-md overflow-hidden border border-border shadow-md">
                       <Image
                        src={`https://placehold.co/400x250.png`}
                        alt={`Placeholder for: ${example.english}`}
                        width={400}
                        height={250}
                        className="object-cover w-full"
                        data-ai-hint={getKeywordsForHint(example.imagePrompt || example.english)}
                      />
                      <p className="text-xs text-muted-foreground p-2 text-center">Image for "{example.imagePrompt}" might appear here.</p>
                    </div>
                  ) : null}
                  <p className="text-md">
                    <span className="font-semibold">English:</span> {example.english.split('*').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-accent">{part}</strong> : part)}
                  </p>
                  <p className="text-md text-right" dir="rtl">
                    <span className="font-semibold ml-1">:عربي</span> {example.arabic.split('*').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-accent">{part}</strong> : part)}
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default LessonExamples;
