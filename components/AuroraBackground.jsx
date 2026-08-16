"use client";

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="aurora-blob w-96 h-96 bg-violet/30 top-0 left-0 animate-float" />
      <div className="aurora-blob w-80 h-80 bg-cyan/20 top-40 right-20 animate-float-delayed" />
      <div className="aurora-blob w-72 h-72 bg-electric/20 bottom-20 left-1/3 animate-float-slow" />
      <div className="aurora-blob w-64 h-64 bg-purple/20 top-1/2 right-0 animate-float" style={{ animationDelay: "3s" }} />
    </div>
  );
}
