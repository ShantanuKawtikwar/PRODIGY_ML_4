import GestureSimulator from '@/components/GestureSimulator';
import { Github, Brain, Cpu, Blocks } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start pb-24 selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="w-full max-w-6xl mx-auto flex items-center justify-between p-6">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <Brain className="text-primary w-6 h-6" />
          Neural<span className="text-muted-foreground font-light">Hand</span>
        </div>
        <Link 
          href="https://github.com/ShantanuKawtikwar/PRODIGY_ML_4" 
          target="_blank"
          className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors glass px-4 py-2 rounded-full border border-white/10"
        >
          <Github className="w-4 h-4" /> View Source
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="w-full max-w-6xl mx-auto px-6 mt-20 md:mt-32 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10 text-xs font-medium text-primary mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Next.js Edge Deployment Ready
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6 max-w-4xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
          Real-time Hand Gesture <br />
          <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Recognition Model</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-balance mb-12">
          A Convolutional Neural Network trained on the LeapGestRecog dataset to accurately classify hand gestures. Built with TensorFlow and OpenCV.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium">
          <div className="flex items-center gap-2 glass px-4 py-3 rounded-xl border border-white/5">
            <Cpu className="text-accent w-5 h-5" /> CNN Architecture
          </div>
          <div className="flex items-center gap-2 glass px-4 py-3 rounded-xl border border-white/5">
            <Blocks className="text-primary w-5 h-5" /> 64x64 Grayscale
          </div>
        </div>
      </section>

      {/* Simulator Section */}
      <section className="w-full px-6 mt-16 md:mt-24">
        <GestureSimulator />
      </section>

    </main>
  );
}
