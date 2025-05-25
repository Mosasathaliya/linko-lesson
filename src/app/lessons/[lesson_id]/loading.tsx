
export default function LoadingLesson() {
  return (
    <div 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: 'calc(100vh - 120px)', // Adjusted height slightly
        padding: '20px', 
        textAlign: 'center', 
        fontSize: '1.5rem', // 24px
        color: 'hsl(var(--foreground))', // Use theme foreground color
        backgroundColor: 'hsl(var(--background))' // Use theme background color
      }}
    >
      <p style={{ marginBottom: '1rem' }}>Loading Lesson...</p>
      <p style={{ fontSize: '1rem', color: 'hsl(var(--muted-foreground))' }}>
        Our AI is preparing your personalized lesson content. This might take a moment.
      </p>
      {/* You can add a simple CSS spinner here if lucide-react was an issue,
          or re-add Loader2 if it was confirmed working.
          For simplicity, I'm omitting the SVG/icon for now.
      */}
    </div>
  );
}
