import { useState } from "react";
import type { ReactNode } from "react";
import type { UniverseTone } from "../../tokens/tokens";
import "./FileTree.css";

export interface FileNode {
  name: string;
  /** Si existe, el nodo es carpeta. */
  children?: FileNode[];
  /** Icono opcional; por defecto carpeta/archivo SVG propios. */
  icon?: ReactNode;
  /** Anotación a la derecha (ej. "tokens", "hook"). */
  meta?: string;
  tone?: UniverseTone;
}

export interface FileTreeProps {
  nodes: FileNode[];
  /** Niveles abiertos por defecto (0 = todo colapsado). */
  defaultDepth?: number;
  className?: string;
  /** aria-label del árbol. */
  label?: string;
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M1.5 4.5a1 1 0 0 1 1-1h3l1.5 1.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-10.5a1 1 0 0 1-1-1v-7.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M4 1.5h5.5L12.5 4.5v10a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M9.5 1.5v3h3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

interface TreeNodeProps {
  node: FileNode;
  depth: number;
  defaultDepth: number;
}

function TreeNode({ node, depth, defaultDepth }: TreeNodeProps) {
  const isFolder = Array.isArray(node.children);
  const [expanded, setExpanded] = useState(depth < defaultDepth);

  if (!isFolder) {
    return (
      <li className="rf-filetree__node" data-tone={node.tone}>
        <span className="rf-filetree__row">
          <span className="rf-filetree__icon">{node.icon ?? <FileIcon />}</span>
          <span className="rf-filetree__name">{node.name}</span>
          {node.meta ? <span className="rf-filetree__meta">{node.meta}</span> : null}
        </span>
      </li>
    );
  }

  return (
    <li className="rf-filetree__node" data-tone={node.tone}>
      <button
        type="button"
        className="rf-filetree__row rf-filetree__folder"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        <span className="rf-filetree__chevron" data-expanded={expanded || undefined}>
          <ChevronIcon />
        </span>
        <span className="rf-filetree__icon">{node.icon ?? <FolderIcon />}</span>
        <span className="rf-filetree__name">{node.name}</span>
        {node.meta ? <span className="rf-filetree__meta">{node.meta}</span> : null}
      </button>
      {expanded && node.children && node.children.length > 0 ? (
        <ul className="rf-filetree__children">
          {node.children.map((child) => (
            <TreeNode key={child.name} node={child} depth={depth + 1} defaultDepth={defaultDepth} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** Árbol de archivos estático y expandible, estilo explorador dev. */
export function FileTree({ nodes, defaultDepth = 1, className, label = "Árbol de archivos" }: FileTreeProps) {
  return (
    <ul className={["rf-filetree", className].filter(Boolean).join(" ")} aria-label={label}>
      {nodes.map((node) => (
        <TreeNode key={node.name} node={node} depth={0} defaultDepth={defaultDepth} />
      ))}
    </ul>
  );
}
