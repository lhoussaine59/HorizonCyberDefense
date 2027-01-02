import type { ReactNode } from "react";
import "./blog-anim.css";

export default function BlogTemplate({ children }: { children: ReactNode }) {
  return (
    <div className="hcd-blog-anim" style={{ display: "contents" }}>
      {children}
    </div>
  );
}
