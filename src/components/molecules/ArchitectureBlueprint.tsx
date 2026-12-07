"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Cpu } from "lucide-react";
import type { ArchitectureNode } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

interface ArchitectureBlueprintProps {
  nodes: ArchitectureNode[];
  releaseKey: string;
}

export default function ArchitectureBlueprint({ nodes, releaseKey }: ArchitectureBlueprintProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { t } = useLanguage();
  const safeIndex = selectedIndex < nodes.length ? selectedIndex : 0;
  const activeNode = nodes[safeIndex];

  return (
    <div className="arch-blueprint">
      <div className="arch-nodes" role="tablist" aria-label={t.architectureBlueprint.tablistAria}>
        {nodes.map((node, index) => {
          const isSelected = index === safeIndex;
          return (
            <button
              key={`${releaseKey}-${node.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(index)}
              className={`arch-node ${isSelected ? "arch-node--active" : ""}`}
            >
              <div className="arch-node__top">
                <span>{`${t.architectureBlueprint.stagePrefix} ${node.stage}`}</span>
                {index < nodes.length - 1 ? (
                  <ArrowRight size={13} aria-hidden="true" />
                ) : (
                  <Cpu size={13} aria-hidden="true" />
                )}
              </div>
              <span className="arch-node__label">{node.label}</span>
              <span className="arch-node__tech">{node.tech}</span>
            </button>
          );
        })}
      </div>

      {activeNode ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${releaseKey}-${activeNode.id}`}
            className="arch-readout"
            role="tabpanel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="arch-readout__header">
              <span className="arch-readout__role">
                {`${activeNode.stage} // ${activeNode.role}`}
              </span>
              <span className="badge">{activeNode.tech}</span>
            </div>
            <p className="arch-readout__detail">{activeNode.detail}</p>
          </motion.div>
        </AnimatePresence>
      ) : null}
    </div>
  );
}
