"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/site";
import { sound } from "@/lib/sound";

interface Sponsor {
  id: string;
  name: string;
  shortLabel: string;
  category: "cash" | "in-kind" | "unconfirmed";
  classification?: "Gold Sponsor" | "Silver Sponsor";
  contribution: string;
  summary: string;
  support: string[];
}

const SPONSORS: Sponsor[] = [
  {
    id: "sooshmaps",
    name: "Sooshmaps",
    shortLabel: "SOOSHMAPS",
    category: "cash",
    classification: "Silver Sponsor",
    contribution: "₹15,000 official cash sponsorship",
    summary: "The first official PICSEL sponsor.",
    support: ["Official cash sponsorship: ₹15,000"],
  },
  {
    id: "subodh-runwal-group",
    name: "Subodh Runwal Group",
    shortLabel: "SUBODH RUNWAL",
    category: "cash",
    classification: "Gold Sponsor",
    contribution: "₹30,000 official cash sponsorship",
    summary: "The second official PICSEL sponsor.",
    support: ["Official cash sponsorship: ₹30,000"],
  },
  {
    id: "sushrut-p",
    name: "Sushrut P",
    shortLabel: "SUSHRUT P",
    category: "unconfirmed",
    classification: "Silver Sponsor",
    contribution: "Silver Sponsor · contribution details to be confirmed",
    summary: "Sushrut P is identified as a Silver Sponsor. Contribution details have not been confirmed.",
    support: ["Silver Sponsor", "Contribution details to be confirmed"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortLabel: "MONGODB",
    category: "in-kind",
    contribution: "In-kind sponsorship",
    summary: "MongoDB's contribution is in-kind, not a cash sponsorship.",
    support: [
      "$500 worth of MongoDB Atlas credits",
      "Mentorship support",
      "Participation in judging the final round",
      "Workshops for VESIT MCA students",
      "Goodies; quantity to be confirmed",
    ],
  },
];

const TOTAL_CHEST_FRAMES = 17;

function XmasChestSprite({ isOpen }: { isOpen: boolean }) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const target = isOpen ? TOTAL_CHEST_FRAMES - 1 : 0;
    if (frameIndex === target) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrameIndex(target);
      return;
    }

    const timer = window.setInterval(() => {
      setFrameIndex((prev) => {
        if (prev < target) return prev + 1;
        if (prev > target) return prev - 1;
        return prev;
      });
    }, 34);

    return () => window.clearInterval(timer);
  }, [frameIndex, isOpen]);

  return (
    <motion.div
      animate={{ scale: isOpen ? 1.05 : 3.95 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "center center" }}
      className="relative flex items-center justify-center will-change-transform"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2 rounded-full blur-2xl transition-opacity duration-500 ${
          isOpen ? "bg-[#ffdd59]/35 opacity-100" : "bg-[#ff5722]/20 opacity-75"
        }`}
      />
      <div
        role="img"
        aria-label={isOpen ? "Opened sponsor chest" : "Closed sponsor chest"}
        style={{
          backgroundImage: `url(${assetPath("/picsel/chest-spritesheet.png")})`,
          backgroundSize: `${TOTAL_CHEST_FRAMES * 100}% 100%`,
          backgroundPosition: `${(frameIndex / (TOTAL_CHEST_FRAMES - 1)) * 100}% 0%`,
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
        }}
        className="relative z-10 size-18 drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] sm:size-20"
      />
    </motion.div>
  );
}

function SponsorDialog({
  sponsor,
  onClose,
  onNavigate,
}: {
  sponsor: Sponsor;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}) {
  const accent =
    sponsor.category === "cash"
      ? "#ffdd59"
      : sponsor.category === "in-kind"
        ? "#4dedf4"
        : "#c4b5fd";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.stopPropagation();
        onNavigate(-1);
      } else if (event.key === "ArrowRight") {
        event.stopPropagation();
        onNavigate(1);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose, onNavigate]);

  return (
    <motion.div
      key="sponsor-detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsor-detail-title"
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
    >
      <motion.div
        key={sponsor.id}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-lg rounded-sm border-[3px] border-[#06000a] bg-[#100010]/[0.97] p-5 shadow-[inset_0_0_0_2px_#5000ff,0_30px_80px_rgba(0,0,0,0.88)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#5000ff]/40 pb-4">
          <div>
            <span
              className="mb-2 inline-block rounded-sm border px-2 py-1 font-pixel text-[9px] tracking-wider"
              style={{
                color: accent,
                borderColor: `${accent}66`,
                backgroundColor: `${accent}1a`,
              }}
            >
              {sponsor.category === "cash"
                ? "OFFICIAL CASH SPONSOR"
                : sponsor.category === "in-kind"
                  ? "OFFICIAL IN-KIND SPONSOR"
                  : sponsor.classification?.toUpperCase() ?? "SPONSOR"}
            </span>
            {sponsor.classification && (
              <p className="mt-2 font-mono text-xs font-semibold text-[#ffdd59]">
                {sponsor.classification}
              </p>
            )}
            <h3
              id="sponsor-detail-title"
              className="font-pixel text-lg tracking-wide text-white mc-text-shadow sm:text-xl"
            >
              {sponsor.name}
            </h3>
            <p className="mt-2 font-mono text-sm text-white/85">
              {sponsor.contribution}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sponsor details"
            className="mc-btn-stone flex size-8 shrink-0 items-center justify-center rounded-sm text-white/85 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="space-y-4 py-4">
          <p className="font-sans text-sm leading-relaxed text-white/90">
            {sponsor.summary}
          </p>
          <div className="rounded-sm border border-white/15 bg-black/40 px-3.5 py-3">
            <span
              className="mb-2 block font-pixel text-[10px] tracking-wider"
              style={{ color: accent }}
            >
              {sponsor.category === "unconfirmed"
                ? "SPONSOR STATUS"
                : "CONFIRMED CONTRIBUTION"}
            </span>
            <ul className="space-y-2">
              {sponsor.support.map((item) => (
                <li
                  key={item}
                  className="font-mono text-xs leading-relaxed text-white/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#5000ff]/40 pt-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous sponsor"
              className="mc-btn-stone flex size-9 items-center justify-center rounded-sm"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next sponsor"
              className="mc-btn-stone flex size-9 items-center justify-center rounded-sm"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mc-btn-stone rounded-sm px-4 py-2 font-pixel text-[10px] tracking-wider"
          >
            CLOSE
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SponsorSlot({
  sponsor,
  onSelect,
}: {
  sponsor: Sponsor;
  onSelect: () => void;
}) {
  const accent =
    sponsor.category === "cash"
      ? "#ffd700"
      : sponsor.category === "in-kind"
        ? "#4dedf4"
        : "#c4b5fd";
  return (
    <button
      type="button"
      onClick={onSelect}
      className="relative flex min-h-32 flex-col items-center justify-center gap-2 bg-[#8b8b8b] p-4 text-center shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] transition-colors hover:bg-[#9c9c9c] sm:min-h-36"
      aria-label={`${sponsor.name}: ${sponsor.contribution}`}
    >
      <span
        aria-hidden="true"
        className="size-10 border-4 border-black/40"
        style={{
          background: `linear-gradient(135deg, ${accent} 0 42%, #4a4a4a 42% 58%, ${accent} 58%)`,
          boxShadow: `inset 2px 2px 0 rgba(255,255,255,.55), 0 0 14px ${accent}55`,
        }}
      />
      <span className="font-pixel text-[10px] leading-snug text-white mc-text-shadow sm:text-xs">
        {sponsor.shortLabel}
      </span>
      {sponsor.classification && (
        <span className="font-mono text-[9px] font-semibold text-[#ffdd59]">
          {sponsor.classification}
        </span>
      )}
      <span className="max-w-full truncate font-mono text-[10px] text-white">
        {sponsor.contribution}
      </span>
    </button>
  );
}

export function Sponsors() {
  const [chestOpen, setChestOpen] = useState(false);
  const [selectedSponsor, setSelectedSponsor] = useState<Sponsor | null>(null);

  useEffect(() => {
    const handleStep = (event: Event) => {
      const action = (event as CustomEvent<"open" | "close">).detail;
      if (action === "open") {
        sound.playLevelUp();
        setChestOpen(true);
      } else if (action === "close") {
        sound.playClick();
        setSelectedSponsor(null);
        setChestOpen(false);
      }
    };
    window.addEventListener("picsel-sponsors-chest", handleStep);
    return () =>
      window.removeEventListener("picsel-sponsors-chest", handleStep);
  }, []);

  const toggleChest = () => {
    sound.playClick();
    setSelectedSponsor(null);
    setChestOpen((open) => !open);
  };

  const openSponsor = (sponsor: Sponsor) => {
    sound.playXpOrb();
    setSelectedSponsor(sponsor);
  };

  const navigateSponsor = (direction: -1 | 1) => {
    if (!selectedSponsor) return;
    sound.playClick();
    const currentIndex = SPONSORS.findIndex(
      (sponsor) => sponsor.id === selectedSponsor.id,
    );
    const nextIndex =
      (currentIndex + direction + SPONSORS.length) % SPONSORS.length;
    setSelectedSponsor(SPONSORS[nextIndex]);
  };

  return (
    <section
      id="sponsors"
      data-chest-open={chestOpen ? "true" : "false"}
      className="relative flex flex-1 flex-col justify-start overflow-hidden border-t border-white/15 bg-[#1e2739] pt-[132px] pb-4 sm:pt-[148px] sm:pb-5"
    >
      <div className="pointer-events-none absolute inset-0 mc-bedrock-pattern opacity-35" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-3.5 max-w-3xl text-center sm:mb-4">
          <div className="mb-2 inline-flex items-center gap-2 rounded border border-white/20 bg-[#233047]/90 px-3.5 py-1">
            <Sparkles className="size-3.5 text-[#ffdd59]" />
            <span className="font-pixel text-[11px] uppercase tracking-widest text-[#ffdd59]">
              SECTOR 03 · PARTNER LOOT CHEST
            </span>
          </div>
          <h2 className="font-pixel text-2xl leading-tight tracking-wide text-white mc-text-shadow sm:text-4xl">
            SPONSORS &amp; ALLIES
          </h2>
        </header>

        <div className="relative flex w-full flex-1 flex-col items-center justify-center pb-24 sm:pb-28">
          <AnimatePresence>
            {chestOpen && (
              <motion.div
                key="sponsor-chest"
                initial={{ opacity: 0, y: 150, scale: 0.42 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 140, scale: 0.42 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[660px] origin-bottom rounded-sm border-2 border-black bg-[#c6c6c6] p-4 shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_26px_65px_rgba(0,0,0,0.65)] sm:max-w-[720px] sm:p-5"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-0.5">
                  <span className="font-pixel text-sm text-[#3f3f3f] sm:text-base">
                    Large Chest
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#555555]">
                    CLICK ANY SLOT TO INSPECT
                  </span>
                </div>

                <div className="mb-3">
                  <span className="mb-1.5 block px-0.5 font-pixel text-[10px] text-[#7a4b00] sm:text-xs">
                    GOLD SPONSORS
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {SPONSORS.filter(
                      (sponsor) => sponsor.classification === "Gold Sponsor",
                    ).map((sponsor) => (
                      <SponsorSlot
                        key={sponsor.id}
                        sponsor={sponsor}
                        onSelect={() => openSponsor(sponsor)}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <span className="mb-1.5 block px-0.5 font-pixel text-[10px] text-[#155e75] sm:text-xs">
                    SILVER SPONSORS
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {SPONSORS.filter(
                      (sponsor) => sponsor.classification === "Silver Sponsor",
                    ).map((sponsor) => (
                      <SponsorSlot
                        key={sponsor.id}
                        sponsor={sponsor}
                        onSelect={() => openSponsor(sponsor)}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <span className="mb-1.5 block px-0.5 font-pixel text-[10px] text-[#514080] sm:text-xs">
                    IN-KIND SPONSORS
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {SPONSORS.filter(
                      (sponsor) => sponsor.category === "in-kind",
                    ).map((sponsor) => (
                      <SponsorSlot
                        key={sponsor.id}
                        sponsor={sponsor}
                        onSelect={() => openSponsor(sponsor)}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={toggleChest}
            initial={false}
            animate={
              chestOpen
                ? { top: "calc(100% - 104px)", y: "0%" }
                : { top: "44%", y: "-50%" }
            }
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            title={chestOpen ? "Close sponsor chest" : "Open sponsor chest"}
            aria-label={chestOpen ? "Close sponsor chest" : "Open sponsor chest"}
            className="absolute left-1/2 z-20 flex -translate-x-1/2 flex-col items-center focus-visible:outline-none"
          >
            <XmasChestSprite isOpen={chestOpen} />
            <motion.span
              animate={{ y: chestOpen ? 0 : 104 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[#ffdd59]/45 bg-[#161e2e]/90 px-3.5 py-1 font-pixel text-[10px] tracking-wider text-[#ffdd59] shadow-lg sm:text-[11px]"
            >
              {!chestOpen && <ChevronDown className="size-3.5 shrink-0" />}
              {chestOpen
                ? "LOOT UNPACKED · SCROLL DOWN FOR PRIZES"
                : "SCROLL DOWN OR CLICK CHEST TO OPEN"}
            </motion.span>
          </motion.button>
        </div>

      </div>

      <AnimatePresence>
        {selectedSponsor && (
          <SponsorDialog
            sponsor={selectedSponsor}
            onClose={() => {
              sound.playClick();
              setSelectedSponsor(null);
            }}
            onNavigate={navigateSponsor}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
