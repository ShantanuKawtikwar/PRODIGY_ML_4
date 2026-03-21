'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, Scan, AlertCircle, CheckCircle2 } from 'lucide-react';

const mockPredictions = [
  { gesture: 'Palm', confidence: 98.5 },
  { gesture: 'L-Sign', confidence: 96.2 },
  { gesture: 'Fist', confidence: 99.1 },
  { gesture: 'Peace', confidence: 94.8 },
  { gesture: 'Ok', confidence: 97.4 },
];

export default function GestureSimulator() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<{ gesture: string; confidence: number } | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  const simulateScan = () => {
    if (!preview) return;
    
    setIsScanning(true);
    setResult(null);
    
    // Simulate API delay
    setTimeout(() => {
      const randomResult = mockPredictions[Math.floor(Math.random() * mockPredictions.length)];
      setResult(randomResult);
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 glass-card rounded-3xl p-8 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="grid md:grid-cols-2 gap-12 relative z-10">
        
        {/* Upload Section */}
        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">Image Analysis</h2>
            <p className="text-muted-foreground text-sm">
              Upload an image of a hand gesture to test the model (Vercel-compatible Mock Mode).
            </p>
          </div>

          <div 
            className={`border-2 border-dashed rounded-2xl p-8 transition-colors flex flex-col items-center justify-center text-center gap-4 cursor-pointer min-h-[300px]
              ${preview ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-border/80 hover:bg-white/5'}`}
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <div className="relative w-full h-full min-h-[220px] rounded-xl overflow-hidden group">
                <img src={preview} alt="Preview" className="w-full h-full object-cover absolute inset-0" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-medium flex items-center gap-2">
                    <Camera className="w-5 h-5" /> Change Image
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center mb-2 text-muted-foreground group-hover:text-foreground group-hover:scale-110 transition-all">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-medium text-lg">Click or drag image to upload</p>
                  <p className="text-sm text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                </div>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange}
            />
          </div>

          <button 
            onClick={simulateScan}
            disabled={!preview || isScanning}
            className="w-full relative overflow-hidden rounded-xl bg-white text-black font-semibold py-4 flex items-center justify-center gap-2 transition-transform disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
          >
            {isScanning ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                  <Scan className="w-5 h-5" />
                </motion.div>
                Analyzing Gesture...
              </>
            ) : (
              <>
                <Scan className="w-5 h-5" />
                Run Recognition Model
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        <div className="flex flex-col gap-6 h-full border-l border-white/10 pl-0 md:pl-12 pt-8 md:pt-0">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">Model Prediction</h2>
            <p className="text-muted-foreground text-sm">
              Displays the highest confidence class identified by the CNN.
            </p>
          </div>

          <div className="flex-1 flex flex-col justify-center relative min-h-[300px]">
            <AnimatePresence mode="wait">
              {isScanning ? (
                <motion.div 
                  key="scanning"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center text-center gap-6"
                >
                  <div className="relative w-32 h-32">
                    <motion.div 
                      className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.div 
                      className="absolute inset-2 border-4 border-accent rounded-full border-b-transparent"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Scan className="w-8 h-8 text-white/50 animate-pulse" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium animate-pulse">Running Neural Network Pipeline...</h3>
                    <p className="text-sm text-muted-foreground font-mono">Resizing (64x64) • Normalizing • Conv2D</p>
                  </div>
                </motion.div>
              ) : result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-8 h-full justify-center"
                >
                  <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 flex items-start gap-4">
                    <CheckCircle2 className="w-8 h-8 text-primary shrink-0" />
                    <div>
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider mb-1">Detected Gesture</h3>
                      <p className="text-4xl font-bold text-white tracking-tight">{result.gesture}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-medium text-white/70">Confidence Score</span>
                      <span className="text-2xl font-bold font-mono text-white">{result.confidence}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden border border-white/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-accent to-primary relative"
                      >
                        <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]" style={{ transform: 'skewX(-20deg)' }} />
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="mt-auto bg-white/5 rounded-xl p-4 border border-white/10 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <p className="text-xs text-white/60 leading-relaxed">
                      This is a Vercel-compatible edge simulation. The original CNN model requires TensorFlow 
                      and is designed to run locally on OpenCV camera feeds.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center text-muted-foreground h-full gap-4"
                >
                  <div className="w-20 h-20 rounded-full border border-dashed border-border flex items-center justify-center shrink-0">
                    <Scan className="w-8 h-8 opacity-50" />
                  </div>
                  <p>Upload an image and run the model to view predictions.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
