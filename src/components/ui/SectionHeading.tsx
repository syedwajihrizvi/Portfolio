import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Props {
  index: string;
  label: string;
  title: ReactNode;
  subtitle?: ReactNode;
}

function SectionHeading({ index, label, title, subtitle }: Props) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__line" />
        {label}
      </span>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </Reveal>
  );
}

export default SectionHeading;
