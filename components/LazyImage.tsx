"use client";
import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Skeleton } from "./ui/skeleton";
const LazyImage = ({ ...props }: ImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full h-full">
      {!isLoaded && <Skeleton className="w-full h-full" />}
      <Image
        {...props}
        className="h-full w-full object-cover"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

export default LazyImage;
