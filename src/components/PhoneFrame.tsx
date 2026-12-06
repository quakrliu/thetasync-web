import Image from 'next/image';

interface PhoneFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

// A real app screenshot inside a simple device outline.
export default function PhoneFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes = '(min-width: 1024px) 320px, 70vw',
  className = '',
}: PhoneFrameProps) {
  return (
    <div
      className={`rounded-[2.6rem] border border-white/10 bg-[#121C20] p-2 shadow-[0_40px_120px_-40px_rgba(111,191,173,0.35)] ${className}`}
    >
      <div className="overflow-hidden rounded-[2.1rem]">
        <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} className="block h-auto w-full" />
      </div>
    </div>
  );
}
