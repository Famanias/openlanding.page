"use client";

import { MessageSquare, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { PHONE } from "./contact";

/** Phones only. Stays out of the way while the quiz itself is on screen. */
export function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const quiz = document.getElementById("start");
    if (!quiz) return;
    const observer = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting));
    observer.observe(quiz);
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Quick actions" className="crd-mobilebar crd-dark" data-show={show}>
      <a href="#start" className="crd-btn crd-btn-mint flex-1">Start audit</a>
      <a href={PHONE.tel} className="crd-btn crd-btn-ghost"><Phone aria-hidden="true" className="h-4 w-4" /> Call</a>
      <a href={PHONE.sms} className="crd-btn crd-btn-ghost"><MessageSquare aria-hidden="true" className="h-4 w-4" /> Text</a>
    </nav>
  );
}
