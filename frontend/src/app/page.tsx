'use client';
import dynamic from 'next/dynamic';

const EditorCanvas = dynamic(() => import('../editor/components/EditorCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-screen h-screen flex items-center justify-center bg-canvas">
      <div className="text-center space-y-4">
        <div className="relative mx-auto w-12 h-12">
          <div className="absolute inset-0 border-2 border-accent/20 rounded-full" />
          <div className="absolute inset-0 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
        <div>
          <p className="text-accent font-mono font-bold text-sm">MiniMDE</p>
          <p className="text-muted font-mono text-xs mt-1">Chargement de l'éditeur...</p>
        </div>
      </div>
    </div>
  ),
});

export default function Home() {
  return <EditorCanvas />;
}
