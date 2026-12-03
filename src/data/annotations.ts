export type AnnotationColor = 'accent' | 'warning' | 'danger' | 'white';

export type StepAnnotation =
  | {
      type: 'arrow';
      from: [number, number];
      to: [number, number];
      label?: string;
      color?: AnnotationColor;
    }
  | {
      type: 'box';
      x: number;
      y: number;
      w: number;
      h: number;
      label?: string;
      color?: AnnotationColor;
    }
  | {
      type: 'badge';
      x: number;
      y: number;
      number: number | string;
      label?: string;
      color?: AnnotationColor;
    };
