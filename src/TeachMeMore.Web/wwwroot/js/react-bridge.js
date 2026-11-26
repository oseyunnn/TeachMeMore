import {
  mountReactComponent,
  updateReactComponent,
  unmountReactComponent
} from '../react/teachmemore-react.js';

export function mount(element, componentName, propsJson, dotNetRef) {
  if (!element) {
    return;
  }

  const props = propsJson ? JSON.parse(propsJson) : {};
  const onEvent = dotNetRef
    ? (eventName, payload) => {
        dotNetRef.invokeMethodAsync(
          'HandleReactEventAsync',
          eventName,
          payload !== undefined ? JSON.stringify(payload) : null
        );
      }
    : undefined;

  mountReactComponent(element, componentName, props, onEvent);
}

export function update(element, propsJson, dotNetRef) {
  if (!element) {
    return;
  }

  const props = propsJson ? JSON.parse(propsJson) : {};
  const onEvent = dotNetRef
    ? (eventName, payload) => {
        dotNetRef.invokeMethodAsync(
          'HandleReactEventAsync',
          eventName,
          payload !== undefined ? JSON.stringify(payload) : null
        );
      }
    : undefined;

  updateReactComponent(element, props, onEvent);
}

export function unmount(element) {
  if (!element) {
    return;
  }

  unmountReactComponent(element);
}
