type Pipe = { readable: ReadableStream<Uint8Array>; writable: WritableStream<Uint8Array> };

/** The Workers runtime moves bytes through these two itself. A plain TransformStream would run JavaScript for every chunk. */
const runtime = globalThis as unknown as {
  FixedLengthStream?: new (length: number) => Pipe;
  IdentityTransformStream?: new () => Pipe;
};

export function nativePipe(length?: number): Pipe {
  if (length !== undefined && runtime.FixedLengthStream) return new runtime.FixedLengthStream(length);
  return runtime.IdentityTransformStream ? new runtime.IdentityTransformStream() : new TransformStream<Uint8Array, Uint8Array>();
}
