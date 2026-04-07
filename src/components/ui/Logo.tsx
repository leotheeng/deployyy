import { Hand } from "lucide-react";

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* 4 hands gathered in a circle/center */}
      <div className="relative w-10 h-10 flex items-center justify-center">
         <Hand className="w-6 h-6 text-primary absolute -translate-x-2 -translate-y-2 rotate-45" />
         <Hand className="w-6 h-6 text-amber-500 absolute translate-x-2 -translate-y-2 -rotate-45" />
         <Hand className="w-6 h-6 text-primary absolute -translate-x-2 translate-y-2 135deg rotate-[135deg]" />
         <Hand className="w-6 h-6 text-amber-500 absolute translate-x-2 translate-y-2 -rotate-[135deg]" />
      </div>
      <span className="ml-4 font-heading font-black text-xl tracking-tighter">
        Hope<span className="text-primary italic">Connect</span>
      </span>
    </div>
  );
};

export default Logo;
