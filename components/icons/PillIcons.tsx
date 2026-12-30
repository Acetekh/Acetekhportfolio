import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

const Icon = ({ size = 32, children, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const UiUxDesignIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="4" y="12" width="46" height="44" rx="10" fill="#E3CDB0"/>
    <rect x="4" y="8" width="46" height="44" rx="10" fill="#FFF4E3"/>
    <rect x="11" y="15" width="20" height="14" rx="5" fill="#FF4F7B"/>
    <circle cx="40" cy="22" r="6.5" fill="#4D6BFF"/>
    <rect x="11" y="34" width="15" height="11" rx="4" fill="#A6E22E"/>
    <g transform="translate(41 40) rotate(45)">
    <rect x="-6.5" y="-27" width="13" height="9" rx="4" fill="#C41E4D"/>
    <rect x="-6.5" y="-22" width="13" height="7" rx="0" fill="#FFF4E3"/>
    <rect x="-6.5" y="-17" width="13" height="27" rx="0" fill="#FFD23F"/>
    <rect x="1.5" y="-17" width="5" height="27" rx="0" fill="#E5A800"/>
    <path d="M-6.5 10H6.5L1.6 20.5Q0 23 -1.6 20.5Z" fill="#FFDDB0"/>
    <path d="M-2.9 17.7H2.9L1.6 20.5Q0 23 -1.6 20.5Z" fill="#1B1420"/>
    </g>
  </Icon>
);

export const ResponsiveDesignIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="19" y="44" width="14" height="12" rx="2" fill="#D14E0B"/>
    <rect x="12" y="52" width="28" height="6" rx="3" fill="#FF7A2F"/>
    <rect x="3" y="11" width="49" height="36" rx="9" fill="#E5A800"/>
    <rect x="3" y="7" width="49" height="36" rx="9" fill="#FFD23F"/>
    <rect x="9" y="13" width="37" height="24" rx="5" fill="#1B1420"/>
    <rect x="13" y="17" width="16" height="16" rx="4" fill="#FF4F7B"/>
    <rect x="33" y="17" width="9" height="5" rx="2.5" fill="#FFF4E3"/>
    <rect x="33" y="26" width="9" height="5" rx="2.5" fill="#FFF4E3"/>
    <rect x="37" y="25" width="25" height="37" rx="9" fill="#141017"/>
    <rect x="39" y="27" width="21" height="33" rx="7" fill="#6FAE0C"/>
    <rect x="39" y="27" width="21" height="30" rx="7" fill="#A6E22E"/>
    <rect x="43" y="31" width="13" height="11" rx="3.5" fill="#FF4F7B"/>
    <rect x="43" y="45" width="13" height="4" rx="2" fill="#FFF4E3"/>
    <rect x="43" y="51" width="8" height="3" rx="1.5" fill="#FFF4E3"/>
  </Icon>
);

export const DatabaseDesignIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M8 41V50C8 56 18.7 60 32 60S56 56 56 50V41Z" fill="#7440D6"/>
    <ellipse cx="32" cy="41" rx="24" ry="9" fill="#A874FF"/>
    <circle cx="17" cy="54" r="2.4" fill="#FFF4E3"/>
    <path d="M8 27V36C8 42 18.7 46 32 46S56 42 56 36V27Z" fill="#E5A800"/>
    <ellipse cx="32" cy="27" rx="24" ry="9" fill="#FFD23F"/>
    <circle cx="17" cy="40" r="2.4" fill="#FFF4E3"/>
    <path d="M8 13V22C8 28 18.7 32 32 32S56 28 56 22V13Z" fill="#FF4F7B"/>
    <ellipse cx="32" cy="13" rx="24" ry="9" fill="#FF86A5"/>
    <circle cx="17" cy="26" r="2.4" fill="#FFF4E3"/>
    <path d="M20 12.5C23 10 27.5 9 32 9" fill="none" stroke="#FFF4E3" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
  </Icon>
);

export const FrontendDevIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="4" y="14" width="56" height="44" rx="11" fill="#D14E0B"/>
    <rect x="4" y="9" width="56" height="44" rx="11" fill="#FF7A2F"/>
    <path d="M4 20C4 13.9 8.9 9 15 9H49C55.1 9 60 13.9 60 20V21H4Z" fill="#FFF4E3"/>
    <circle cx="13" cy="15" r="2.7" fill="#FF4F7B"/>
    <circle cx="21" cy="15" r="2.7" fill="#FFD23F"/>
    <circle cx="29" cy="15" r="2.7" fill="#4D6BFF"/>
    <path d="M20 29L12.5 37L20 45" fill="none" stroke="#FFF4E3" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M44 29L51.5 37L44 45" fill="none" stroke="#FFF4E3" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M35.5 27.5L28.5 46.5" fill="none" stroke="#1B1420" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round"/>
  </Icon>
);

export const MobileIcon = (props: IconProps) => (
  <Icon {...props}>
    <g transform="rotate(-10 26 32)">
    <rect x="9" y="7" width="33" height="54" rx="10" fill="#2B40CC"/>
    <rect x="9" y="3" width="33" height="54" rx="10" fill="#4D6BFF"/>
    <rect x="14" y="10" width="23" height="39" rx="5" fill="#1B1420"/>
    <rect x="17" y="13" width="17" height="12" rx="4" fill="#6FE3FF"/>
    <rect x="17" y="28" width="7.5" height="7.5" rx="2.5" fill="#FF4F7B"/>
    <rect x="26.5" y="28" width="7.5" height="7.5" rx="2.5" fill="#A6E22E"/>
    <rect x="17" y="38.5" width="17" height="7" rx="3.5" fill="#FFF4E3"/>
    <rect x="21.5" y="51.6" width="8" height="2.6" rx="1.3" fill="#FFF4E3"/>
    </g>
    <path d="M49 14.5L35.5 36.5Q34 39 37 39H44L40.5 54.5Q40 58 42.6 55.6L60 35Q62 32 58.5 32H51.5L54 16Q54 11 49 14.5Z" fill="#141017"/>
    <path d="M50 17.5L38.4 36H48L44.2 51.5L58 35H48.2L51.4 18.2Q51.4 15.6 50 17.5Z" fill="#FFD23F"/>
  </Icon>
);

export const PrototypingIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="9" width="25" height="31" rx="8" fill="#7440D6"/>
    <rect x="3" y="5" width="25" height="31" rx="8" fill="#A874FF"/>
    <rect x="8" y="10" width="15" height="10" rx="3.5" fill="#FFF4E3"/>
    <rect x="8" y="24" width="15" height="6" rx="3" fill="#FFD23F"/>
    <rect x="37" y="24" width="24" height="33" rx="8" fill="#6FAE0C"/>
    <rect x="37" y="20" width="24" height="33" rx="8" fill="#A6E22E"/>
    <rect x="42" y="25" width="14" height="14" rx="4" fill="#FFF4E3"/>
    <rect x="42" y="43" width="9" height="5" rx="2.5" fill="#1B1420"/>
    <path d="M23 27C36 27 26 13 40 13H44C48.5 13 49 14.5 49 17" fill="none" stroke="#141017" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M23 27C36 27 26 13 40 13H44C48.5 13 49 14.5 49 17" fill="none" stroke="#FF7A2F" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="22.5" cy="27" r="4.6" fill="#FF7A2F"/>
    <path d="M16.5 35.5L38 45.5Q41.5 47.4 38 48.8L30.4 51.4L27.4 59.4Q26 62.8 24.2 59.4L13.6 38.6Q12 34 16.5 35.5Z" fill="#141017"/>
    <path d="M18 38L36.4 46.8L28.6 49.6L25.6 57.6L16.2 39.6Q15.8 37 18 38Z" fill="#FF4F7B"/>
  </Icon>
);
