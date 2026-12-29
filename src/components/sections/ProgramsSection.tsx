"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PROGRAMS, type ProgramItem } from "@/data/repRepublic";
import {
  PlusCloseIcon,
  ProgramsTabIcon,
  StarFillIcon,
} from "@/components/icons";
import { CeoCard } from "@/components/CeoCard";
import { RollingButton } from "@/components/RollingButton";
import { BlurRevealText } from "@/components/BlurRevealText";

function SortableProgramRow({
  program,
  rank,
}: {
  program: ProgramItem;
  rank: number;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: program.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 30 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`flex cursor-grab items-center justify-between gap-4 rounded-[8px] border border-[#090909]/25 bg-white px-4 py-3 text-[#090909] active:cursor-grabbing ${
        isDragging ? "shadow-xl ring-2 ring-[#FF4400]" : "hover:border-[#090909]"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF4400] text-[12px] font-semibold text-white">
          {rank}
        </span>
        <div>
          <div className="font-display text-[17px] font-semibold leading-tight">
            {program.title}
          </div>
          <div className="text-[12px] text-[#5E5E5E]">{program.meta}</div>
        </div>
      </div>
      <span className="text-[12px] font-medium uppercase tracking-wider text-[#5E5E5E]">
        Drag
      </span>
    </div>
  );
}

export function ProgramsSection() {
  const [orderedPrograms, setOrderedPrograms] = useState<ProgramItem[]>(PROGRAMS);
  const [plannerOpen, setPlannerOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setOrderedPrograms((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  return (
    <section id="programs" className="relative z-[6] w-full bg-[#FFF569] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <ProgramsTabIcon className="h-5 w-5" />
              <span>Programs</span>
            </div>

            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[72px] lg:text-[84px]">
              <BlurRevealText text="Find Your Program" />
            </h2>

            <p className="mt-5 max-w-[380px] text-[16px] font-medium leading-[1.5] text-[#090909]/70">
              Inspire every member to reach their full potential through smart, safe,
              and high-energy training.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4">
              <CeoCard label="Ask CEO" variant="dark" />

              {/* Interactive Program Stack Priority Modal (Radix Dialog + dnd-kit) */}
              <Dialog.Root open={plannerOpen} onOpenChange={setPlannerOpen}>
                <Dialog.Trigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-[#090909] underline decoration-[#090909]/40 underline-offset-4 transition-colors hover:text-[#FF4400] hover:decoration-[#FF4400]"
                  >
                    Customize &amp; reorder your training stack
                  </button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs" />
                  <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[12px] border border-[#090909]/25 bg-[#FFF569] p-6 text-[#090909] shadow-2xl focus:outline-none">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Dialog.Title className="font-display text-[28px] font-semibold leading-tight tracking-[-0.02em]">
                          Prioritize Your Programs
                        </Dialog.Title>
                        <Dialog.Description className="mt-1 text-[14px] text-[#090909]/70">
                          Drag and drop programs in the order you want to tackle them.
                        </Dialog.Description>
                      </div>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close program planner"
                          className="flex h-9 w-9 items-center justify-center rounded-[6px] text-[#090909] hover:bg-[#090909]/10"
                        >
                          <PlusCloseIcon className="h-5 w-5" />
                        </button>
                      </Dialog.Close>
                    </div>

                    <div className="mt-5 flex flex-col gap-2.5">
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                      >
                        <SortableContext
                          items={orderedPrograms.map((p) => p.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          {orderedPrograms.map((prog, index) => (
                            <SortableProgramRow
                              key={prog.id}
                              program={prog}
                              rank={index + 1}
                            />
                          ))}
                        </SortableContext>
                      </DndContext>
                    </div>

                    <div className="mt-6 flex items-center justify-end gap-3">
                      <Dialog.Close asChild>
                        <RollingButton variant="dark" className="h-10 px-5 text-[14px]">
                          Save Order
                        </RollingButton>
                      </Dialog.Close>
                      <RollingButton
                        href="/contact"
                        variant="primary"
                        onClick={() => setPlannerOpen(false)}
                        className="h-10 px-5 text-[14px]"
                      >
                        Enroll Now
                      </RollingButton>
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </div>
        </div>

        {/* Right Sticky-Stacking Program Cards */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          {orderedPrograms.map((program, idx) => {
            const isWhite = program.theme === "white";
            const stickyTop = 92 + idx * 22;

            return (
              <article
                key={program.id}
                style={{ top: `${stickyTop}px` }}
                className={`sticky rounded-[10px] border border-[#090909]/35 p-6 shadow-[0_8px_28px_rgba(0,0,0,0.06)] md:p-8 ${
                  isWhite ? "bg-white" : "bg-[#FFF569]"
                }`}
              >
                <div className="text-[15px] font-medium text-[#FF4400]">
                  {program.number}
                </div>

                <h3 className="font-display mt-3 text-[34px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#090909] md:text-[46px]">
                  {program.title}
                </h3>

                <p className="mt-4 max-w-[520px] text-[15px] font-medium leading-[1.5] text-[#5E5E5E] md:text-[16px]">
                  {program.description}
                </p>

                <div className="mt-4 text-[15px] font-medium text-[#090909]">
                  {program.meta}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#090909]/25 pt-5">
                  <div>
                    <div className="flex items-center gap-1 text-[#FF4400]">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <StarFillIcon key={s} className="h-[15px] w-[15px]" />
                      ))}
                    </div>
                    <div className="mt-1.5 text-[14px] font-medium text-[#5E5E5E]">
                      {program.trusted}
                    </div>
                  </div>

                  <RollingButton href="/contact" variant="primary" className="h-11 px-6">
                    Enroll Now
                  </RollingButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
