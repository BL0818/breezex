/// <reference types="vite/client" />

import 'react';

declare module 'react' {
  interface Attributes {
    [key: string]: unknown;
  }

  interface HTMLAttributes<T> {
    [key: string]: unknown;
  }

  interface SVGProps<T> {
    [key: string]: unknown;
  }
}

export {};
