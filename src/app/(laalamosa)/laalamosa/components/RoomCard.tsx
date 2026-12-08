'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { RoomData } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import { Disclosure } from './Disclosure';
import {
  CurtainPhoto,
  MagneticButton,
  TACTILE_SPRING,
} from './MotionPrimitives';

interface RoomCardProps {
  room: RoomData;
  featured?: boolean;
}

export function RoomCard({ room, featured = false }: RoomCardProps) {
  const { openRoomDossier, openStayDrawer } = useEstate();
  const shouldReduce = useReducedMotion() ?? false;

  const detailsBlock = (
    <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
      <div>
        <h3 className="text-ink">{room.name}</h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink tabular-nums">
          <span>{`${room.sqft.toLocaleString()} sq ft`}</span>
          <span className="h-3.5 w-px bg-rule-light" aria-hidden="true" />
          <span>{`From $${room.rate} per night`}</span>
        </div>

        <p className="mt-3 text-base text-ink-secondary">{room.description}</p>
      </div>

      <div className="flex flex-col gap-4">
        <Disclosure label="Architecture and policies">
          <ul className="m-0 list-disc space-y-1.5 pl-4">
            {room.architectureNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-2.5 text-sm text-ink-muted">{room.policiesNote}</p>
        </Disclosure>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton
            maxPullPx={4}
            onClick={() => openRoomDossier(room.id)}
            aria-label={`Room notes for ${room.name}`}
            className="la-btn la-btn-outline"
          >
            Room notes
          </MagneticButton>
          <MagneticButton
            maxPullPx={5.5}
            onClick={() => openStayDrawer({ roomId: room.id })}
            aria-label={`Select room ${room.name}`}
            className="la-btn la-btn-accent"
          >
            Select room
          </MagneticButton>
        </div>
      </div>
    </div>
  );

  if (featured) {
    return (
      <motion.article
        whileHover={shouldReduce ? undefined : { y: -4 }}
        transition={TACTILE_SPRING}
        className="group grid w-full grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-rule-light bg-paper p-5 min-[60rem]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[60rem]:items-stretch min-[60rem]:gap-8 min-[60rem]:p-6"
      >
        <div className="min-w-0">
          <CurtainPhoto
            id={room.imageId}
            aspectRatio="4 / 3"
            roundedClassName="rounded-2xl"
            roundedPx={16}
            frameClassName="h-full"
            parallaxStrength="medium"
            hoverZoom
          />
        </div>
        {detailsBlock}
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={shouldReduce ? undefined : { y: -4 }}
      transition={TACTILE_SPRING}
      className="group flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-rule-light bg-paper"
    >
      <CurtainPhoto
        id={room.imageId}
        aspectRatio="4 / 3"
        roundedClassName="rounded-none"
        roundedPx={0}
        parallaxStrength="subtle"
        hoverZoom
      />
      <div className="flex flex-1 flex-col p-5">{detailsBlock}</div>
    </motion.article>
  );
}
