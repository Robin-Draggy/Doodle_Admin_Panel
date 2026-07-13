import { type FC, useMemo } from "react";

interface SparklineProps {
  data: number[];
  color: string;
}

export const Sparkline: FC<SparklineProps> = ({
  data,
  color,
}) => {
  const points = useMemo(() => {
    const width = 220;
    const height = 48;

    const max = Math.max(...data);
    const min = Math.min(...data);

    return data
      .map((value, index) => {
        const x = (index / (data.length - 1)) * width;

        const y =
          height -
          ((value - min) / (max - min || 1)) * height;

        return `${x},${y}`;
      })
      .join(" ");
  }, [data]);

  return (
    <svg
      viewBox="0 0 220 48"
      className="mt-5 h-12 w-full"
      preserveAspectRatio="none"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
};