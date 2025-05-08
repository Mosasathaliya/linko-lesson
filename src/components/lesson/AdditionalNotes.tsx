"use client";

import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StickyNote } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';


interface AdditionalNotesProps {
  notes?: string;
}

const AdditionalNotes: FC<AdditionalNotesProps> = ({ notes }) => {
  if (!notes) {
    return null;
  }

  return (
    <Card className="mb-6 shadow-lg border-primary/50">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl text-primary">
          <StickyNote className="mr-2 h-6 w-6" />
          Additional Notes (ملاحظات إضافية)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg hover:no-underline sr-only">Toggle Notes</AccordionTrigger>
            <AccordionContent>
              <p className="text-md leading-relaxed whitespace-pre-line">{notes}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default AdditionalNotes;
