import { useEffect, useState, useCallback } from "react";

export default function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchCat = useCallback((isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError("");

    fetch("https://api.freeapi.app/api/v1/public/cats/cat/random")
      .then((res) => res.json())
      .then((data) => {
        setCat(data?.data ?? null);
      })
      .catch(() => setError("Failed to fetch cat"))
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  useEffect(() => { fetchCat(); }, [fetchCat]);

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
      <div className="w-10 h-10 border-2 border-[#333] border-t-white rounded-full animate-spin" />
      <p className="text-[#444] text-xs tracking-[0.2em] uppercase">Finding a cat...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
      <span className="text-white text-3xl">✕</span>
      <p className="text-[#555] text-xs tracking-[0.15em] uppercase">{error}</p>
      <button
        onClick={() => fetchCat()}
        className="mt-2 text-[0.65rem] tracking-[0.2em] uppercase text-[#444] border border-[#1f1f1f] px-5 py-2 hover:border-[#3a3a3a] hover:text-white transition-all duration-300"
      >
        Try Again
      </button>
    </div>
  );

  const traits = [
    { label: "Affection",     value: cat?.affection_level },
    { label: "Intelligence",  value: cat?.intelligence },
    { label: "Energy",        value: cat?.energy_level },
    { label: "Social",        value: cat?.social_needs },
    { label: "Child Friendly",value: cat?.child_friendly },
    { label: "Dog Friendly",  value: cat?.dog_friendly },
  ].filter((t) => t.value != null);

  const tags = [
    cat?.temperament?.split(",")?.[0]?.trim(),
    cat?.life_span && `${cat.life_span} yrs`,
    cat?.weight?.metric && `${cat.weight.metric} kg`,
    cat?.hypoallergenic === 1 && "Hypoallergenic",
    cat?.lap === 1 && "Lap Cat",
    cat?.indoor === 1 && "Indoor",
  ].filter(Boolean);

  return (
    
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-14 font-[DM_Sans] flex flex-col">

      {/* Header */}
      <div className="max-w-2xl mx-auto w-full mb-14">
        <p className="text-[0.65rem] tracking-[0.3em] uppercase text-[#333] mb-3">Random</p>
        <div className="flex items-end justify-between border-b border-[#1a1a1a] pb-6">
          <h1 className="font-[Bebas_Neue] text-5xl md:text-7xl text-white tracking-wider leading-none">
            Cat Viewer
          </h1>
          <button
            onClick={() => fetchCat(true)}
            disabled={refreshing}
            className="mb-1 flex items-center gap-2 text-[0.65rem] tracking-[0.2em] uppercase text-[#444] border border-[#1f1f1f] px-5 py-2 hover:border-[#3a3a3a] hover:text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {refreshing && (
              <span className="w-3 h-3 border border-[#555] border-t-white rounded-full animate-spin" />
            )}
            Next Cat
          </button>
        </div>
      </div>

      {/* Card */}
      <div className="max-w-2xl mx-auto w-full">
        <div className="bg-[#111] border border-[#1f1f1f] rounded-sm overflow-hidden">

          {/* Image */}
          <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <img
              key={cat?.id}
              src={cat?.image}
              alt={cat?.name ?? "Random cat"}
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 h-16  from-[#111] to-transparent" />

            {cat?.origin && (
              <span className="absolute top-4 left-4 text-[9px] font-medium tracking-[0.18em] uppercase text-black bg-white px-2.5 py-1 rounded-2xl">
                {cat.origin}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="px-6 pt-5 pb-6">
            <div className="w-6 h-px bg-[#2a2a2a] mb-4" />

            <h2 className="font-[Bebas_Neue] text-3xl tracking-wider text-[#f0f0f0] leading-none mb-1">
              {cat?.name}
              {cat?.alt_names && (
                <span className="text-lg text-[#333] ml-3">/ {cat.alt_names}</span>
              )}
            </h2>

            {cat?.description && (
              <p className="text-sm font-light text-[#444] leading-relaxed line-clamp-3 mt-3 mb-5">
                {cat.description}
              </p>
            )}

            {/* Trait bars */}
            {traits.length > 0 && (
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-5">
                {traits.map(({ label, value }) => (
                  <div key={label}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[0.6rem] tracking-[0.12em] uppercase text-[#333]">{label}</span>
                      <span className="text-[0.6rem] tracking-[0.12em] uppercase text-[#2a2a2a]">{value}/5</span>
                    </div>
                    <div className="h-px bg-[#1c1c1c] w-full relative">
                      <div
                        className="h-px bg-[#444] absolute top-0 left-0 transition-all duration-700"
                        style={{ width: `${(value / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1c1c1c]">
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.6rem] tracking-[0.12em] uppercase text-[#333] border border-[#1f1f1f] px-2 py-0.5 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {cat?.wikipedia_url && (
                <a
                  href={cat.wikipedia_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[0.6rem] tracking-[0.12em] uppercase text-[#2a2a2a] hover:text-white transition-colors duration-200"
                >
                  Wikipedia ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <p className="text-center text-[0.6rem] tracking-[0.2em] uppercase text-[#222] mt-6">
          Click "Next Cat" for a new one
        </p>
      </div>

      {/* Footer */}
      <div className="max-w-2xl mx-auto w-full mt-16 pt-6 border-t border-[#111] flex justify-center">
        <p className="text-[0.6rem] tracking-[0.25em] uppercase text-[#222]">Cat Viewer — FreeAPI</p>
      </div>

    </div>
  );
}