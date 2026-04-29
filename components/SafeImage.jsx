"use client";

import { useMemo, useState } from "react";

export function SafeImage({ src, fallbackSrc, alt = "", ...props }) {
  const initial = useMemo(() => src ?? fallbackSrc, [src, fallbackSrc]);
  const [current, setCurrent] = useState(initial);

  return (
    <img
      {...props}
      src={current}
      alt={alt}
      onError={() => {
        if (fallbackSrc && current !== fallbackSrc) setCurrent(fallbackSrc);
      }}
    />
  );
}

