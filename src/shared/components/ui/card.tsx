import type { ReactNode } from "react";

type Props = {
  className?: string;
  children: ReactNode;
};

export function Card({ children, ...props }: Props) {
  return <div {...props} className={"bg-white rounded-[16px] overflow-hidden border-1 border-[#E6E9F2] " + props.className}>{children}</div>;
}