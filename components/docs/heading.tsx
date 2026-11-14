import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";
import React, {
  Children,
  ComponentProps,
  isValidElement,
  ReactElement,
  ReactNode
} from "react";

export function HeadingWithCopy({
  tag: Tag,
  baseClassName,
  children,
  className,
  id,
  ...props
}: ComponentProps<"h1"> & {
  tag: "h1" | "h2" | "h3" | "h4" | "h5";
  baseClassName: string;
}) {
  const headingText = getTextFromChildren(children);
  const headingId = id ?? getHeadingId(children);

  return (
    <div className="group relative">
      <Tag id={headingId} className={cn(baseClassName, className)} {...props}>
        <HeadingAnchor id={headingId}>{children}</HeadingAnchor>
      </Tag>
      <CopyButton
        text={headingText}
        docs={false}
        className="hover:bg-muted text-muted-foreground pointer-events-auto absolute -top-4 right-10 py-1.75 opacity-0 transition-opacity duration-200 ease-in-out group-hover:opacity-100"
      />
    </div>
  );
}

function getTextFromChildren(children: ReactNode): string {
  return Children.toArray(children)
    .map(child => {
      if (typeof child === "string" || typeof child === "number") {
        return child;
      }
      if (isValidElement(child)) {
        const element = child as ReactElement<{ children?: ReactNode }>;
        return getTextFromChildren(element.props.children);
      }
      return "";
    })
    .join("");
}

function getNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(child => getNodeText(child)).join("");
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getNodeText(node.props.children);
  }

  return "";
}

function getHeadingId(children: React.ReactNode) {
  const id = getNodeText(children)
    .trim()
    .replace(/\s+/g, "-")
    .replace(/'/g, "")
    .replace(/\?/g, "")
    .toLowerCase();

  return id || undefined;
}

function HeadingAnchor({
  id,
  children
}: {
  id?: string;
  children: React.ReactNode;
}) {
  if (!id) {
    return children;
  }

  return (
    <a className="group no-underline" href={`#${id}`}>
      <span className="underline-offset-4 group-hover:underline">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="heading-anchor text-muted-foreground ml-2 opacity-0 group-hover:opacity-100">
        #
      </span>
    </a>
  );
}
