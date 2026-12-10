type Props = { bar: string; src: string; width: number; height: number; alt: string; eager?: boolean; className?: string };

/** A screenshot in a dark window frame: three dots and a label, then the picture. */
export function BrowserFrame({ bar, src, width, height, alt, eager, className = "" }: Props) {
  return (
    <div className={`overflow-hidden rounded-[22px] border border-line-2 bg-[#07070a] shadow-[0_50px_120px_-50px_rgba(0,0,0,0.9)] ${className}`}>
      <div className="window-bar">
        <i className="size-[9px] rounded-full bg-[#2c3038]" />
        <i className="size-[9px] rounded-full bg-[#2c3038]" />
        <i className="size-[9px] rounded-full bg-[#2c3038]" />
        <span className="ml-2">{bar}</span>
      </div>
      <img src={src} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full" />
    </div>
  );
}
