import React from "react";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { BrutalBox } from "./BrutalBox";
import { Arrow } from "./Arrow";

export type FlowNode = {
  label: string;
  sub?: string;
  fill?: string;
  highlight?: boolean;
};

type Props = {
  nodes: FlowNode[];
  arrowLabel?: string;
  nodeW?: number;
  nodeH?: number;
  style?: React.CSSProperties;
};

export const FlowDiagram: React.FC<Props> = ({
  nodes,
  arrowLabel,
  nodeW = 260,
  nodeH = 160,
  style,
}) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: theme.space.s3, ...style }}>
    {nodes.map((n, i) => (
      <React.Fragment key={i}>
        <BrutalBox
          fill={n.highlight ? theme.colors.lime : n.fill ?? theme.colors.paper}
          pad={theme.space.s4}
          style={{
            width: nodeW,
            height: nodeH,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: display.fontFamily, fontSize: 52, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
            {n.label}
          </div>
          {n.sub && (
            <div style={{ marginTop: 8, fontFamily: mono.fontFamily, fontSize: 16, letterSpacing: theme.tracking.wide, color: theme.colors.ink, textTransform: "uppercase", opacity: 0.7 }}>
              {n.sub}
            </div>
          )}
        </BrutalBox>
        {i < nodes.length - 1 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            {arrowLabel && i === 0 && (
              <div style={{ fontFamily: mono.fontFamily, fontSize: 16, letterSpacing: theme.tracking.wide, color: theme.colors.textDim, textTransform: "uppercase" }}>
                {arrowLabel}
              </div>
            )}
            <Arrow dir="right" length={80} thickness={8} />
          </div>
        )}
      </React.Fragment>
    ))}
  </div>
);
