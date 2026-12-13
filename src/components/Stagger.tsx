import React from "react";
import { Entrance } from "./Entrance";

type Props = { children: React.ReactNode[]; delay?: number; step?: number };

export const Stagger: React.FC<Props> = ({ children, delay = 0, step = 4 }) => (
  <>
    {React.Children.map(children, (child, i) => (
      <Entrance key={i} delay={delay + i * step}>
        {child}
      </Entrance>
    ))}
  </>
);
