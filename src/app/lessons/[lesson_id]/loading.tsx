import { Loader2 } from 'lucide-react';

export default function LoadingLesson() {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
      <Loader2 className="h-16 w-16 text-primary animate-spin mb-6" />
      <h2 className="text-2xl font-semibold text-foreground mb-2">Loading Lesson...</h2>
      <p className="text-muted-foreground text-center">
        Our AI is preparing your personalized lesson content. This might take a moment.
      </p>
    </div>
  );
}
