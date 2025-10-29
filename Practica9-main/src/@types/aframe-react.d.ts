declare module "aframe-react" {
  import * as React from "react";

  export interface EntityProps {
    primitive?: string;
    [key: string]: any; // permite cualquier prop de A-Frame
  }

  export const Entity: React.FC<EntityProps>;
  export const Scene: React.FC<any>;
}