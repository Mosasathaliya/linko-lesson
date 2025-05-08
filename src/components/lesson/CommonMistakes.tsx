"use client";

import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface CommonMistakesProps {
  mistakes?: string;
}

const CommonMistakes: FC<CommonMistakesProps> = ({ mistakes }) => {
  if (!mistakes) {
    return null;
  }

  return (
    <Card className="mb-6 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl">
          <AlertTriangle className="mr-2 h-6 w-6 text-destructive" />
          Common Mistakes (أخطاء شائعة)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
             <AccordionTrigger className="text-lg hover:no-underline sr-only">Toggle Mistakes</AccordionTrigger>
            <AccordionContent>
              <p className="text-md leading-relaxed whitespace-pre-line">{mistakes}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default CommonMistakes;
