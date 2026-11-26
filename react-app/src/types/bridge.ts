export type ReactEventHandler = (eventName: string, payload?: unknown) => void;

export interface BridgeMountOptions<TProps = Record<string, unknown>> {
  props: TProps;
  onEvent?: ReactEventHandler;
}

export interface AccuracyPoint {
  date: string;
  accuracy: number;
  reviewedCount: number;
}
