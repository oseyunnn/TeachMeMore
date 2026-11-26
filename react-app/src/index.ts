import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { AccuracyTrendChart } from './charts/AccuracyTrendChart';
import type { ReactEventHandler } from './types/bridge';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const componentRegistry: Record<string, React.ComponentType<any>> = {
  AccuracyTrendChart
};

interface MountedInstance {
  root: Root;
  componentName: string;
}

const mountedInstances = new Map<HTMLElement, MountedInstance>();

export function mountReactComponent(
  container: HTMLElement,
  componentName: string,
  props: Record<string, unknown> = {},
  onEvent?: ReactEventHandler
): void {
  const Component = componentRegistry[componentName];
  if (!Component) {
    throw new Error(`React component "${componentName}" is not registered.`);
  }

  let instance = mountedInstances.get(container);
  if (!instance) {
    const root = createRoot(container);
    instance = { root, componentName };
    mountedInstances.set(container, instance);
  }

  instance.root.render(React.createElement(Component, { ...props, onEvent }));
}

export function updateReactComponent(
  container: HTMLElement,
  props: Record<string, unknown> = {},
  onEvent?: ReactEventHandler
): void {
  const instance = mountedInstances.get(container);
  if (!instance) {
    return;
  }

  const Component = componentRegistry[instance.componentName];
  if (Component) {
    instance.root.render(React.createElement(Component, { ...props, onEvent }));
  }
}

export function unmountReactComponent(container: HTMLElement): void {
  const instance = mountedInstances.get(container);
  if (instance) {
    instance.root.unmount();
    mountedInstances.delete(container);
  }
}
