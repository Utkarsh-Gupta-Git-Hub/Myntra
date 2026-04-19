import React from "react";

const LoadingSpinner = ({
  size = 12,
  color = "rgb(15, 17, 16)",
  speed = 0.75,
  gap = 4,
  count = 3,
}) => {
  const dots = Array.from({ length: count });

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      {dots.map((_, index) => (
        <span
          key={index}
          style={{
            backgroundColor: color,
            width: `${size}px`,
            height: `${size}px`,
            margin: `0 ${gap / 2}px`,
            borderRadius: "50%",
            display: "inline-block",
            animation: `pulse ${speed}s cubic-bezier(0.2, 0.68, 0.18, 1.08) ${
              index * 0.12
            }s infinite both`,
          }}
        />
      ))}
    </div>
  );
};

export default LoadingSpinner;