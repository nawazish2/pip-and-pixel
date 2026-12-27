"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ContactsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ContactsIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 3h10q3 0 3 3v12q0 3 -3 3h-10q-3 0 -3 -3v-12q0 -3 3 -3ZM2 8h3M2 16h3M10.6 10a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M9 17q4-6 8 0"/>
      </IconBase>
    );
  },
);

export const Contacts = ContactsIcon;
export default ContactsIcon;
