import type { BezierDefinition, Variants } from "motion/react";

export const AnimateFromRight: Variants = {
  init: {
    x: 50,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
  },
};

export const AnimateFromLeft: Variants = {
  init: {
    x: -50,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
  },
};

export const AnimateFromTop: Variants = {
  init: {
    y: -50,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
  },
};

export const AnimateFromBottom: Variants = {
  init: {
    y: 50,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
  },
};

export const AnimateFromSmall: Variants = {
  init: {
    scale: 0,
  },
  animate: {
    scale: 1,
  },
};

export const EaseInOutCubic: BezierDefinition = [0.65, 0.05, 0.36, 1];
