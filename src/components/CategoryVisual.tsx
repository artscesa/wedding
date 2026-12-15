import { useState } from 'react';
import {
  Building2,
  Camera,
  Gem,
  Gift,
  Heart,
  Mail,
  Shirt,
  Sparkles,
} from 'lucide-react';
import type { CategoryId } from '../types/wedding';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackVariant?: 'venue' | 'ring' | 'attire' | 'prewedding' | 'favor' | 'couple';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackVariant = 'venue',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const gradientByVariant = {
      venue: 'from-[#F3ECE6] via-[#EAE0D7] to-[#DFD2C5]',
      ring: 'from-[#F5F1EC] via-[#ECE5DC] to-[#E2D8CC]',
      attire: 'from-[#F4ECEE] via-[#EBDFE3] to-[#E2CFD5]',
      prewedding: 'from-[#ECEFF2] via-[#E1E7EC] to-[#D4DDE4]',
      favor: 'from-[#F3F0E9] via-[#E8E2D7] to-[#DCD4C5]',
      couple: 'from-[#F5ECEF] via-[#EADCE0] to-[#DFCBD2]',
    }[fallbackVariant];

    return (
      <div
        className={`relative w-full h-full bg-gradient-to-br ${gradientByVariant} flex flex-col items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/80 text-[#8C2D46] flex items-center justify-center shadow-sm mb-2">
          {fallbackVariant === 'venue' && <Building2 className="w-6 h-6" />}
          {fallbackVariant === 'ring' && <Gem className="w-6 h-6" />}
          {fallbackVariant === 'attire' && <Shirt className="w-6 h-6" />}
          {fallbackVariant === 'prewedding' && <Camera className="w-6 h-6" />}
          {fallbackVariant === 'favor' && <Gift className="w-6 h-6" />}
          {fallbackVariant === 'couple' && <Heart className="w-6 h-6" />}
        </div>
        {fallbackTitle && (
          <span className="text-xs font-medium text-[#5E5256] line-clamp-2 max-w-[200px]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function RomanticBackdrop({
  imageSrc,
  alt,
}: {
  imageSrc: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {!failed && (
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCFB]/68 via-[#FDFCFB]/82 to-[#FDFCFB]/92 backdrop-blur-[1.5px]" />
    </div>
  );
}

export function CategoryIcon({
  categoryId,
  className = 'w-6 h-6',
}: {
  categoryId: CategoryId;
  className?: string;
}) {
  switch (categoryId) {
    case 'venue':
      return <Building2 className={className} />;
    case 'rings':
      return <Gem className={className} />;
    case 'attire':
      return <Shirt className={className} />;
    case 'prewedding':
      return <Heart className={className} />;
    case 'favors':
      return <Gift className={className} />;
    case 'photoVideo':
      return <Camera className={className} />;
    case 'cards':
      return <Mail className={className} />;
    case 'extras':
      return <Sparkles className={className} />;
  }
}
