import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { HighlightStory } from '../data/menu';
import { LazyImage } from './LazyImage';

interface StoryModalProps {
  story: HighlightStory | null;
  onClose: () => void;
}

export function StoryModal({ story, onClose }: StoryModalProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [story?.id]);

  useEffect(() => {
    if (!story) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setIndex((i) => Math.min(story.slides.length - 1, i + 1));
      }
      if (e.key === 'ArrowLeft') {
        setIndex((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [story, onClose]);

  if (!story) return null;
  const slide = story.slides[index];

  const handleNext = () => {
    if (index < story.slides.length - 1) {
      setIndex(index + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0709]/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${story.label} highlight story`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm aspect-[9/14] max-h-[84vh] rounded-[28px] overflow-hidden bg-[#5C1418] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <LazyImage
          key={slide.image}
          src={slide.image}
          alt={slide.caption}
          className="h-full w-full"
          eager
        />

        {/* Contrast scrims */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#2A0709]/95 via-[#2A0709]/55 to-transparent"
          aria-hidden="true"
        />

        {/* Progress segments */}
        <div className="absolute inset-x-4 top-4 flex gap-1.5" aria-hidden="true">
          {story.slides.map((_, idx) => (
            <div
              key={idx}
              className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden"
            >
              <div
                className={`h-full rounded-full bg-[#F2C4C4] transition-all duration-300 ${
                  idx <= index ? 'w-full' : 'w-0'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute inset-x-4 top-7 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={story.coverImage}
              alt=""
              className="h-9 w-9 rounded-full object-cover ring-2 ring-[#F2C4C4]"
            />
            <div>
              <p className="font-display text-sm font-semibold leading-tight text-[#FFF4F0]">
                {story.label}
              </p>
              <p className="text-xs text-[#F2C4C4]">@sweetspot_maroc</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close story"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-[#FFF4F0] hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Story caption */}
        <div className="absolute inset-x-5 bottom-6">
          <h3 className="font-display text-2xl font-bold text-[#FFF4F0] leading-tight">
            {slide.caption}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#FFF4F0]/90">
            {slide.detail}
          </p>
          <p className="mt-3 text-xs text-[#F2C4C4]/90 tabular-nums">
            {index + 1} / {story.slides.length}
          </p>
        </div>

        {/* Tap zones */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={index === 0}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-[#FFF4F0] hover:bg-black/55 disabled:opacity-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4] transition-all cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label={index < story.slides.length - 1 ? 'Next slide' : 'Finish story'}
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-[#FFF4F0] hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4] transition-all cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
