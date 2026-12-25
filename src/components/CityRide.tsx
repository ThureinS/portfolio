"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { startRide } from "@/lib/city/ride";

interface CityRideProps {
  hero: ReactNode;
  cards: ReactNode;
  stops: ReactNode;
}

/**
 * The bus ride. The text comes from the server; this component draws the city
 * around it and moves everything with the scroll.
 */
export default function CityRide({ hero, cards, stops }: CityRideProps) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => startRide(stage.current!), []);

  return (
    <div id="stage" ref={stage}>
      <div id="sun" />
      <div className="layer" data-layer="clouds" />
      {hero}
      <div className="layer" data-layer="skyline" />
      <div className="layer" data-layer="skylineNight" />
      <div className="layer" data-layer="street" />
      <div className="layer" data-layer="bushes" />
      <div id="dark" />
      <div className="layer" data-layer="streetNight" />
      <div className="layer" data-layer="harbour" />
      <div className="layer" data-layer="bus" />
      {cards}
      {stops}
    </div>
  );
}
