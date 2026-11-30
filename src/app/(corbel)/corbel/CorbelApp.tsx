'use client';
import { MotionRoot } from './components/MotionPrimitives';

import { CorbelLanding } from './components/CorbelLanding';

function CorbelPageContent() {
  return <CorbelLanding />;
}

export default function CorbelApp() {
  return (
    <MotionRoot>
      <CorbelPageContent />
    </MotionRoot>
  );
}
