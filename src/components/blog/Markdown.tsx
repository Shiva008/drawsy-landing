import Image from "next/image";
import ReactMarkdown from "react-markdown";
import gfm from "remark-gfm";
import { siteConfig } from "@/config/site";

export function Markdown({ children }: { children: string }) {
  return <ReactMarkdown remarkPlugins={[gfm]} components={{
    a: ({ href, children }) => <a href={href?.replace(siteConfig.url + "/", "/")}>{children}</a>,
    img: ({ src, alt }) => typeof src === "string" ?
      <Image src={src.replace(siteConfig.url + "/", "/")} alt={alt ?? ""} width={1200} height={720} sizes="(max-width: 820px) 92vw, 760px" /> : null,
    h2: ({ children }) => <h2 id={children === "Legal business name" ? "legal-name" : undefined}>{children}</h2>,
    table: ({ children }) => <div className="table-scroll" tabIndex={0}><table>{children}</table></div>,
  }}>{children}</ReactMarkdown>;
}
