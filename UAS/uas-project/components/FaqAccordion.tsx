"use client";

import { Accordion } from "react-bootstrap";
import { faqs } from "@/data/faq";

export default function FaqAccordion() {
  return (
    <Accordion className="w-100">
      {faqs.map((faq, index) => (
        <Accordion.Item
          eventKey={index.toString()}
          key={index}
          className="mb-2 border rounded"
        >
          <Accordion.Header className="fw-semibold">{faq.q}</Accordion.Header>
          <Accordion.Body className="text-muted">{faq.a}</Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}