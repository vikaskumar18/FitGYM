export type ID = string;

export interface Timestamped {
  createdAt: string;
  updatedAt: string;
}

export type RemoteData<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };
