import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0f] text-white p-4">
      <div className="max-w-xl text-center space-y-8">
        <h1 className="text-5xl font-serif font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
          FashionFlow
        </h1>
        <p className="text-xl text-zinc-400 leading-relaxed">
          Hyperlocal fashion discovery & fulfillment platform.
          <br />
          Transforming offline boutiques into digital powerhouses.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link 
            href="/demo"
            className="group flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-medium text-lg hover:bg-zinc-200 transition-all active:scale-95"
          >
            Launch Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="pt-12 flex items-center justify-center gap-2 text-sm text-zinc-600">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          System Operational
        </div>
      </div>
    </div>
  );
}
