import Image from "next/image";

/**
 * MarketChain logo for page headers.
 * Two transparent variants: dark text for the light theme, white text for the dark theme.
 */
export default function BrandLogo({ className = "h-10 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <>
      <Image
        src="/brand/marketchain-logo.png"
        alt="MarketChain"
        width={339}
        height={128}
        priority={priority}
        className={`${className} dark:hidden`}
      />
      <Image
        src="/brand/marketchain-logo-dark.png"
        alt="MarketChain"
        width={339}
        height={128}
        priority={priority}
        className={`hidden ${className} dark:block`}
      />
    </>
  );
}
