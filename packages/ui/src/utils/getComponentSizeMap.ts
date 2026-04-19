import type { CompassSize } from "../types/common";

export const getComponentSizeMap = (size: CompassSize) => {
  switch (size) {
    case "sm":
      return {
        minHeight: 36,
        paddingX: 12,
        fontSize: 13
      };
    case "lg":
      return {
        minHeight: 48,
        paddingX: 18,
        fontSize: 15
      };
    case "md":
    default:
      return {
        minHeight: 42,
        paddingX: 16,
        fontSize: 14
      };
  }
};

