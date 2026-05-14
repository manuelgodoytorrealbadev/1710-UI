export const uiMotionClasses = {
  fade: 'ui-motion-fade',
  scale: 'ui-motion-scale',
  floating: 'ui-motion-floating',
  hover: 'ui-motion-hover',
} as const;

export type UiMotionClass = (typeof uiMotionClasses)[keyof typeof uiMotionClasses];
