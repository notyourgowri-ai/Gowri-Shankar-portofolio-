"use client";

import React, { useMemo, useState } from "react";
import { Network, Share2 } from "lucide-react";
import { knowledgeGraphNodes } from "@/data/upgradeExplore";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function TechnicalKnowledgeGraph() {
  const [selectedId, setSelectedId] = useState(knowledgeGraphNodes[6].id); // Cybersecurity central focus
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeNode =
    knowledgeGraphNodes.find((n) => n.id === activeId) ?? knowledgeGraphNodes[0];

  const uniqueEdges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ a: (typeof knowledgeGraphNodes)[number]; b: (typeof knowledgeGraphNodes)[number]; key: string }> = [];

    knowledgeGraphNodes.forEach((node) => {
      node.connectedIds.forEach((targetId) => {
        const pairKey = [node.id, targetId].sort().join("--");
        if (seen.has(pairKey)) return;
        const target = knowledgeGraphNodes.find((n) => n.id === targetId);
        if (!target) return;
        seen.add(pairKey);
        list.push({ a: node, b: target, key: pairKey });
      });
    });
    return list;
  }, []);

  return (
    <section
      id="graph"
      className="relative scroll-mt-24 py-20 sm:py-28 bg-[#FFFFFF] text-[#32145F] border-b border-[#8055D9]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone="light"
          kicker="Conceptual Architecture Map"
          title="TECHNICAL KNOWLEDGE GRAPH"
          subtitle="Explore how core languages, databases, networking, operating systems, IoT hardware, and cybersecurity interconnect conceptually."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop / Tablet Interactive SVG Graph (with accessible mobile node grid fallback) */}
          <Reveal className="lg:col-span-8 rounded-3xl border border-[#8055D9]/25 bg-[#F3EDFF] p-4 sm:p-6">
            <div className="hidden md:block">
              <svg
                viewBox="0 0 900 560"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive conceptual relationship graph connecting Programming, C, Python, SQL, Computer Networking, Operating Systems, Cybersecurity, IoT, and Software Development"
              >
                {/* Connecting Edges */}
                {uniqueEdges.map(({ a, b, key }) => {
                  const highlighted = a.id === activeId || b.id === activeId;
                  return (
                    <line
                      key={key}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={highlighted ? "#32145F" : "#8055D9"}
                      strokeOpacity={highlighted ? 0.92 : 0.25}
                      strokeWidth={highlighted ? 2.4 : 1.2}
                    />
                  );
                })}

                {/* Nodes */}
                {knowledgeGraphNodes.map((node) => {
                  const isSelected = node.id === activeId;
                  const isNeighbor = activeNode.connectedIds.includes(node.id);
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="-78"
                        y="-22"
                        width="156"
                        height="44"
                        rx="22"
                        fill={
                          isSelected
                            ? "#32145F"
                            : isNeighbor
                              ? "#FFFFFF"
                              : "#F3EDFF"
                        }
                        stroke={
                          isSelected || isNeighbor
                            ? "#32145F"
                            : "rgba(128,85,217,0.4)"
                        }
                        strokeWidth={isSelected ? 2.2 : 1.3}
                      />
                      <text
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill={isSelected ? "#FFFFFF" : "#32145F"}
                        fontSize="13"
                        fontWeight={isSelected ? "700" : "600"}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile-Friendly Accessible Node Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:hidden">
              {knowledgeGraphNodes.map((node) => {
                const isSelected = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`rounded-2xl border p-3.5 text-left text-xs transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#32145F] text-[#FFFFFF] border-[#32145F] font-semibold"
                        : "bg-[#FFFFFF] text-[#32145F] border-[#8055D9]/25"
                    }`}
                  >
                    <span className="block">{node.label}</span>
                    <span
                      className={`mt-1 block text-[10px] ${
                        isSelected ? "text-[#D7C3FF]" : "text-[#8055D9]"
                      }`}
                    >
                      {node.connectedIds.length} links
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Side Information Panel */}
          <div className="lg:col-span-4 rounded-3xl bg-[#32145F] text-[#FFFFFF] p-7 sm:p-8 shadow-[0_24px_65px_rgba(50,20,95,0.2)] space-y-6">
            <div className="border-b border-[#D7C3FF]/20 pb-4">
              <span className="inline-flex items-center gap-1.5 type-micro text-[#D7C3FF]">
                <Network className="h-3.5 w-3.5" />
                {activeNode.group}
              </span>
              <h3 className="font-serif text-3xl text-[#FFFFFF] mt-1">
                {activeNode.label}
              </h3>
            </div>

            <p className="text-sm text-[#F3EDFF]/90 leading-relaxed">
              {activeNode.summary}
            </p>

            <div>
              <span className="type-micro text-[#D7C3FF] block mb-2.5">
                Core Study Areas
              </span>
              <div className="flex flex-wrap gap-2">
                {activeNode.concepts.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-full border border-[#D7C3FF]/30 bg-[#FFFFFF]/10 px-3 py-1 text-xs text-[#FFFFFF]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="type-micro text-[#D7C3FF] inline-flex items-center gap-1.5 mb-2.5">
                <Share2 className="h-3 w-3" />
                Connected Relationships (Click to Inspect)
              </span>
              <div className="flex flex-wrap gap-2">
                {activeNode.connectedIds.map((connId) => {
                  const target = knowledgeGraphNodes.find((n) => n.id === connId);
                  if (!target) return null;
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => setSelectedId(connId)}
                      className="rounded-full bg-[#FFFFFF] text-[#32145F] hover:bg-[#D7C3FF] px-3 py-1 text-xs font-medium transition-colors cursor-pointer"
                    >
                      → {target.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
