"use client";

import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 28 }) => {
  return (
    <Image
      src="/logo.png"
      alt="Chrono Logo"
      width={size}
      height={size}
      className={className}
    />
  );
};

export default Logo;
