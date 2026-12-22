import { Component, type ReactNode } from 'react';

/*
  Without this, a browser that cannot start WebGL (blocked, disabled, or out of
  contexts) throws while mounting the robot and React unmounts the whole page.
  The robot is decoration, so on failure it is simply left out.
*/
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default SceneBoundary;
