"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ConversationIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ConversationIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 3h8q3 0 3 3v4q0 3 -3 3h-3l-4 3v-3h-1q-3 0 -3 -3v-4q0 -3 3 -3ZM16 8h3q3 0 3 3v4q0 3-3 3v3l-4-3h-4"/>
      </IconBase>
    );
  },
);

export const Conversation = ConversationIcon;
export default ConversationIcon;
