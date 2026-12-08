'use client';

import React from 'react';
import { ROOMS } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import { Dialog } from './Dialog';
import { MagneticButton } from './MotionPrimitives';
import { Photo } from './Photo';

export function RoomDossier() {
  const { dossierRoomId, closeRoomDossier, openStayDrawer } = useEstate();
  const room = dossierRoomId ? ROOMS.find((r) => r.id === dossierRoomId) ?? null : null;

  return (
    <Dialog
      open={room !== null}
      onClose={closeRoomDossier}
      title={room ? room.name : 'Room notes'}
      variant="center"
    >
      {room && (
        <div className="flex flex-col gap-5">
          <Photo id={room.imageId} aspectRatio="4 / 3" roundedClassName="rounded-2xl" />

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-rule-light pb-3 text-sm font-medium text-ink tabular-nums">
            <span>{room.wingLabel}</span>
            <span className="h-3.5 w-px bg-rule-light" aria-hidden="true" />
            <span>{`${room.sqft.toLocaleString()} sq ft`}</span>
            <span className="h-3.5 w-px bg-rule-light" aria-hidden="true" />
            <span>{`From $${room.rate} per night`}</span>
          </div>

          <p className="text-base text-ink-secondary">{room.description}</p>

          <div>
            <h3 className="text-ink">Architectural notes</h3>
            <ul className="mt-2.5 m-0 list-disc space-y-1.5 pl-5 text-sm text-ink-secondary">
              {room.architectureNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-ink-muted">{room.policiesNote}</p>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-rule-light pt-4">
            <MagneticButton
              maxPullPx={4}
              onClick={closeRoomDossier}
              className="la-btn la-btn-outline"
            >
              Close
            </MagneticButton>
            <MagneticButton
              maxPullPx={5}
              onClick={() => openStayDrawer({ roomId: room.id })}
              className="la-btn la-btn-accent"
            >
              Select room
            </MagneticButton>
          </div>
        </div>
      )}
    </Dialog>
  );
}
