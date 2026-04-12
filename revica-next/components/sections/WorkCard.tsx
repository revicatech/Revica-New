// @ts-nocheck
import React from "react";

interface WorkCardProps {
  number: string;
  image: string;
  alt: string;
  title: string;
  category: string;
  href?: string;
  imagePosition?: "left" | "right";
}

export default function WorkCard({
  number,
  image,
  alt,
  title,
  category,
  href = "#",
  imagePosition = "left",
}: WorkCardProps) {
  const modifierClass = `_${number}`;
  const flipClass = imagePosition === "right" ? "image-right" : "";

  return (
    <div className={`home-work-card ${modifierClass} ${flipClass}`.trim()}>
      <a href={href} className="work-card w-inline-block">
        <div className="work-row-image-wrap">
          <img
            src={image}
            loading="lazy"
            alt={alt}
            className="work-card-image"
            width="1521"
            height="660"
          />
        </div>
        <div className="work-row-info-wrap">
          <span className="work-row-number">{number}</span>
          <div className="work-row-main">
            <div className="work-card-title-block">
              <div>//</div>
              <div>{title}</div>
            </div>
            <div className="work-row-category">{category}</div>
          </div>
          <span className="work-row-arrow">↗</span>
        </div>
      </a>
    </div>
  );
}
