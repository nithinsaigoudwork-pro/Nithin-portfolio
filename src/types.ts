export type PanelId =
  | 'labs'
  | 'studio'
  | 'openings'
  | 'shop'
  | 'contact'
  | 'pitch'
  | 'hello';

export interface ActivePanel {
  id: PanelId;
  context?: string;
}
