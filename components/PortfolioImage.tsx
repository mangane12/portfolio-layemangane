'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Layers, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackVariant?: 'project' | 'portrait';
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export default function PortfolioImage({
  src,
  alt,
  fallbackTitle,
  fallbackVariant = 'project',
  sizes,
  className,
  imageClassName,
  priority = false,
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex flex-col items-center justify-center gap-2 rounded border border-light-outline-variant bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant/40 p-4 text-center',
          className
        )}
      >
        {fallbackVariant === 'portrait' ? (
          <User className="h-8 w-8 text-light-primary" aria-hidden="true" />
        ) : (
          <Layers className="h-8 w-8 text-light-primary" aria-hidden="true" />
        )}
        <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface-variant">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-low',
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={cn('object-cover', imageClassName)}
      />
    </div>
  );
}
