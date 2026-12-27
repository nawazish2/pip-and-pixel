"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const WebhookIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WebhookIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 9a4 4 0 1 1 7-2M12 6l-5 10M6 12a4 4 0 1 0 5 5M7 16h10M14 19a4 4 0 1 0 3-7M17 16l-3-5"/>
      </IconBase>
    );
  },
);

export const Webhook = WebhookIcon;
export default WebhookIcon;
