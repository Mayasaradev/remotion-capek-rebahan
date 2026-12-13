import React from "react";
import { Center } from "./Center";
import { BrutalBox } from "./BrutalBox";
import { Label } from "./Label";

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Center>
    <BrutalBox>
      <Label variant="ink">{text}</Label>
    </BrutalBox>
  </Center>
);
