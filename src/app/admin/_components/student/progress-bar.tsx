export const ProgressBar = ({ value }: { value: number }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          width: 110,
          height: 8,
          borderRadius: 4,
          background: "rgba(128, 128, 128, 0.3)",
          overflow: "hidden",
        }}
      >
        <div
          style={{ width: `${value}%`, height: "100%", background: "#22c55e" }}
        />
      </div>
      <span>{value}%</span>
    </div>
  );
};
