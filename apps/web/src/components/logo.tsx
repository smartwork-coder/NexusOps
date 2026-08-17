export const Logo = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M20 5 L35 13 L35 28 L20 36 L5 28 L5 13 Z"
        stroke="currentColor"
        strokeWidth="3"
        fill="transparent"
      />
      <circle cx="20" cy="20.5" r="4" fill="currentColor" />
      <text
        x="45"
        y="27"
        fill="currentColor"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="22"
        fontWeight="bold"
        letterSpacing="-0.5"
      >
        NEXUSOPS
      </text>
    </svg>
  );
};
