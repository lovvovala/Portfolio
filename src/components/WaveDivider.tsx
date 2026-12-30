interface WaveDividerProps {
  variant: 'hero-bottom' | 'cream-to-ocean' | 'ocean-to-cream';
}

// Doubled C1-continuous wave paths (0..1440 + 1440..2880) inside a single SVG
// to eliminate any subpixel seam between repeated tiles at all zoom levels.
const WAVE_PATHS = {
  back: 'M0 40 C360 12 360 12 720 40 C1080 68 1080 68 1440 40 C1800 12 1800 12 2160 40 C2520 68 2520 68 2880 40 L2880 96 L0 96 Z',
  mid: 'M0 38 C240 66 480 66 720 38 C960 10 1200 10 1440 38 C1680 66 1920 66 2160 38 C2400 10 2640 10 2880 38 L2880 96 L0 96 Z',
  front:
    'M0 46 C180 24 180 24 360 46 C540 68 540 68 720 46 C900 24 900 24 1080 46 C1260 68 1260 68 1440 46 C1620 24 1620 24 1800 46 C1980 68 1980 68 2160 46 C2340 24 2340 24 2520 46 C2700 68 2700 68 2880 46 L2880 96 L0 96 Z',
};

interface WaveLayerProps {
  path: string;
  color: string;
  opacity: number;
  trackClass: string;
  bobClass: string;
}

function WaveLayer({
  path,
  color,
  opacity,
  trackClass,
  bobClass,
}: WaveLayerProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 -bottom-2 h-[calc(100%+10px)] ${bobClass}`}
      style={{ opacity }}
    >
      <div className={`h-full w-[200%] ${trackClass}`}>
        <svg
          viewBox="0 0 2880 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full block"
          preserveAspectRatio="none"
        >
          <path d={path} fill={color} />
        </svg>
      </div>
    </div>
  );
}

export function WaveDivider({ variant }: WaveDividerProps) {
  const isHero = variant === 'hero-bottom';
  const fillColor = variant === 'cream-to-ocean' ? '#12284B' : '#FFF8E7';
  const bgClass =
    variant === 'cream-to-ocean' ? 'bg-surface' : 'bg-deep-ocean';

  const layers = (
    <>
      <WaveLayer
        path={WAVE_PATHS.back}
        color={fillColor}
        opacity={0.3}
        trackClass="wave-track wave-track-slow"
        bobClass="wave-bob-slow"
      />
      <WaveLayer
        path={WAVE_PATHS.mid}
        color={fillColor}
        opacity={0.6}
        trackClass="wave-track wave-track-mid"
        bobClass="wave-bob-mid"
      />
      <WaveLayer
        path={WAVE_PATHS.front}
        color={fillColor}
        opacity={1}
        trackClass="wave-track wave-track-fast"
        bobClass="wave-bob-fast"
      />
    </>
  );

  if (isHero) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 w-full h-16 sm:h-20 overflow-hidden leading-none"
      >
        {layers}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative ${bgClass} w-full h-14 sm:h-20 overflow-hidden leading-none -mb-px`}
    >
      {layers}
    </div>
  );
}
