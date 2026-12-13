'use client';
import { Component, type ReactNode } from 'react';

export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div className="absolute inset-0 bg-[#11191f]" style={{backgroundImage: "linear-gradient(180deg, #0002, #000b), url('/images/editorial/ferrari.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}} role="img" aria-label="Gold standard automotive detailing" />;
    return this.props.children;
  }
}
