import { useId } from "react";
import type { AboutSlide } from "@/data/doctor";

const photoOutline = "M132 803C-10 569 133 363 354 278C587 188 699 337 679 618L661 991Q497 1029 264 867Z";

export function ConsultantFrame({ slide }: { slide: AboutSlide }) {
  const id = useId();
  const fill = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      viewBox="0 170 730 890"
      className="mx-auto w-full max-w-[34rem] overflow-visible"
      role="img"
      aria-label={`${slide.image.alt}. ${slide.inset.alt}`}
    >
      <defs>
        <radialGradient id={`${id}-blue`} cx="36%" cy="20%" r="80%">
          <stop stopColor="#76bdff" />
          <stop offset=".5" stopColor="#419af3" />
          <stop offset="1" stopColor="#0063ce" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x2="1" y2=".7">
          <stop stopColor="#eef7ff" />
          <stop offset="1" stopColor="#b6d9ff" />
        </linearGradient>
        <linearGradient id={`${id}-sweep`}>
          <stop stopColor="#003caf" />
          <stop offset="1" stopColor="#269aff" />
        </linearGradient>
        <linearGradient id={`${id}-badge`} x2="0" y2="1">
          <stop stopColor="#008aff" />
          <stop offset="1" stopColor="#002182" />
        </linearGradient>
        <clipPath id={`${id}-portrait`}>
          <path d={slide.image.cutout ? "M60 200H710V974Q537 1057 264 867L60 820Z" : photoOutline} />
        </clipPath>
        <clipPath id={`${id}-room`}>
          <circle cx="179" cy="894" r="130" />
        </clipPath>
      </defs>

      <path fill={fill("rim")} d="M60 477Q230 108 417 188Q199 249 60 477M686 445Q679 568 579 667L548 633Q644 539 686 445" />
      <g stroke="white" strokeWidth="8">
        <path fill={fill("blue")} d="M78 819C-51 536 80 352 312 246C529 145 763 183 697 391Q664 495 559 621L280 897Z" />
        <path fill={fill("sweep")} className="drop-shadow-[0_24px_22px_#075abd30]" d="M130 897Q462 1145 725 978Q552 1069 264 876Z" />
      </g>
      <image
        href={slide.image.src}
        {...slide.image.bounds}
        preserveAspectRatio="xMidYMid slice"
        clipPath={fill("portrait")}
      />
      {!slide.image.cutout && <path d={photoOutline} fill="none" stroke="white" strokeWidth="8" />}
      <g className="drop-shadow-[0_18px_18px_#073f9940]">
        <circle cx="179" cy="894" r="141" fill="white" />
        <image
          href={slide.inset.src}
          x="49" y="764" width="260" height="260"
          preserveAspectRatio="xMidYMid slice"
          clipPath={fill("room")}
        />
        <circle cx="594" cy="985" r="57" fill={fill("badge")} stroke="white" strokeWidth="9" />
        <path fill="white" d="M584 956H604V976H624V996H604V1015H584V996H564V976H584Z" />
        <path fill="none" stroke="#004ac6" strokeWidth="3" d="M569 987H583L587 974L593 999L600 981L604 987H618" />
      </g>
    </svg>
  );
}
