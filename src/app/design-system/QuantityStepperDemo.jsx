"use client";

import { useState } from "react";
import QuantityStepper from "@/components/shared/QuantityStepper";

export default function QuantityStepperDemo() {
  const [quantity, setQuantity] = useState(1);
  return <QuantityStepper label="Double cheeseburger" value={quantity} onChange={setQuantity} />;
}
