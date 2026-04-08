import industrialBg from "@/assets/industrial_bg.png";

export default function FactoryBg() {
  return (
    <div className="fixed inset-0 z-0">
      {/* Industrial background photo */}
      <img
        src={industrialBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.55) saturate(1.15)" }}
      />
      {/* Dark warm overlay so panels/text are legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(8,5,2,0.62) 0%, rgba(15,10,5,0.52) 40%, rgba(10,7,3,0.60) 100%)",
        }}
      />
      {/* Warm orange corner glows for atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 50% 45% at 5%  95%,  rgba(249,115,22,0.28) 0%, transparent 50%),
            radial-gradient(ellipse 45% 40% at 95% 5%,   rgba(220,100,20,0.22) 0%, transparent 48%),
            radial-gradient(ellipse 35% 35% at 80% 85%,  rgba(200,80,15,0.16)  0%, transparent 44%)
          `,
        }}
      />
    </div>
  );
}
