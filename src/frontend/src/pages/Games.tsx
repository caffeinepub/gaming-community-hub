import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Search, ShoppingCart, Star, Users, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Game } from "../backend.d";
import { useCreateCheckoutSession, useGames } from "../hooks/useQueries";

const GENRE_COLORS: Record<string, string> = {
  RPG: "#8B5CF6",
  FPS: "#F59E0B",
  MOBA: "#3DB7FF",
  Strategy: "#22C55E",
  "Battle Royale": "#EC4899",
  Sports: "#F2994A",
  Adventure: "#2F7DFF",
  Simulation: "#14B8A6",
  Horror: "#EF4444",
  Puzzle: "#A78BFA",
  "Action RPG": "#F59E0B",
  Sandbox: "#22C55E",
  Action: "#EF4444",
  "Social Deduction": "#EC4899",
  Roguelike: "#7C3AED",
  Metroidvania: "#0EA5E9",
};

const GAME_IMAGES: Record<string, string> = {
  "Elden Ring": "/assets/generated/game-elden-ring.dim_400x220.jpg",
  Minecraft: "/assets/generated/game-minecraft.dim_400x220.jpg",
  Valorant: "/assets/generated/game-valorant.dim_400x220.jpg",
  "Cyberpunk 2077": "/assets/generated/game-cyberpunk.dim_400x220.jpg",
  "Zelda: Breath of the Wild":
    "/assets/generated/game-zelda-botw.dim_400x220.jpg",
  Fortnite: "/assets/generated/game-fortnite.dim_400x220.jpg",
  "Stardew Valley": "/assets/generated/game-stardew.dim_400x220.jpg",
  "Among Us": "/assets/generated/game-among-us.dim_400x220.jpg",
  "League of Legends":
    "/assets/generated/game-league-of-legends.dim_400x220.jpg",
  "Counter-Strike 2": "/assets/generated/game-cs2.dim_400x220.jpg",
  "Grand Theft Auto V": "/assets/generated/game-gta5.dim_400x220.jpg",
  "The Witcher 3": "/assets/generated/game-witcher3.dim_400x220.jpg",
  "Apex Legends": "/assets/generated/game-apex.dim_400x220.jpg",
  "Overwatch 2": "/assets/generated/game-overwatch2.dim_400x220.jpg",
  "God of War": "/assets/generated/game-god-of-war.dim_400x220.jpg",
  "Dark Souls III": "/assets/generated/game-dark-souls.dim_400x220.jpg",
  "Red Dead Redemption 2": "/assets/generated/game-rdr2.dim_400x220.jpg",
  Hades: "/assets/generated/game-hades.dim_400x220.jpg",
  "Hollow Knight": "/assets/generated/game-hollow-knight.dim_400x220.jpg",
  "Sekiro: Shadows Die Twice": "/assets/generated/game-sekiro.dim_400x220.jpg",
  "Monster Hunter World":
    "/assets/generated/game-monster-hunter.dim_400x220.jpg",
  "Call of Duty: Warzone": "/assets/generated/game-warzone.dim_400x220.jpg",
  "Destiny 2": "/assets/generated/game-destiny2.dim_400x220.jpg",
  "Resident Evil Village": "/assets/generated/game-re-village.dim_400x220.jpg",
};

const GAME_PRICES: Record<string, string> = {
  "Elden Ring": "$59.99",
  Minecraft: "$26.99",
  Valorant: "Free",
  "Cyberpunk 2077": "$39.99",
  "Zelda: Breath of the Wild": "$59.99",
  Fortnite: "Free",
  "Stardew Valley": "$14.99",
  "Among Us": "$4.99",
  "League of Legends": "Free",
  "Counter-Strike 2": "Free",
  "Grand Theft Auto V": "$29.99",
  "The Witcher 3": "$39.99",
  "Apex Legends": "Free",
  "Overwatch 2": "Free",
  "God of War": "$49.99",
  "Dark Souls III": "$59.99",
  "Red Dead Redemption 2": "$59.99",
  Hades: "$24.99",
  "Hollow Knight": "$14.99",
  "Sekiro: Shadows Die Twice": "$59.99",
  "Monster Hunter World": "$29.99",
  "Call of Duty: Warzone": "Free",
  "Destiny 2": "Free",
  "Resident Evil Village": "$39.99",
};

const FALLBACK_GAMES: Game[] = [
  {
    id: 1n,
    title: "Elden Ring",
    genre: "Action RPG",
    description:
      "An epic open-world action RPG set in the Lands Between, featuring challenging combat and rich lore.",
    rating: "4.9",
    playerCount: "12M+",
    releaseYear: 2022n,
    coverColor: "#C0A060",
  },
  {
    id: 2n,
    title: "Minecraft",
    genre: "Sandbox",
    description:
      "A world-building sandbox game where creativity knows no bounds. Build, explore, and survive.",
    rating: "4.8",
    playerCount: "140M+",
    releaseYear: 2011n,
    coverColor: "#4CAF50",
  },
  {
    id: 3n,
    title: "Valorant",
    genre: "FPS",
    description:
      "A tactical 5v5 shooter combining precise gunplay with unique agent abilities.",
    rating: "4.6",
    playerCount: "14M+",
    releaseYear: 2020n,
    coverColor: "#FF4655",
  },
  {
    id: 4n,
    title: "Cyberpunk 2077",
    genre: "RPG",
    description:
      "An open-world action-adventure story set in Night City, a megalopolis obsessed with power and body modification.",
    rating: "4.5",
    playerCount: "25M+",
    releaseYear: 2020n,
    coverColor: "#F5C84B",
  },
  {
    id: 5n,
    title: "Zelda: Breath of the Wild",
    genre: "Adventure",
    description:
      "Explore a vast open world in this stunning adventure as Link discovers the secrets of Hyrule.",
    rating: "4.9",
    playerCount: "30M+",
    releaseYear: 2017n,
    coverColor: "#22C55E",
  },
  {
    id: 6n,
    title: "Fortnite",
    genre: "Battle Royale",
    description:
      "Drop into an ever-changing battleground and be the last one standing in this iconic battle royale.",
    rating: "4.2",
    playerCount: "350M+",
    releaseYear: 2017n,
    coverColor: "#9B59B6",
  },
  {
    id: 7n,
    title: "Stardew Valley",
    genre: "Simulation",
    description:
      "A charming farming RPG where you build your dream farm, befriend villagers, and explore mysterious caves.",
    rating: "4.9",
    playerCount: "20M+",
    releaseYear: 2016n,
    coverColor: "#A0D468",
  },
  {
    id: 8n,
    title: "Among Us",
    genre: "Social Deduction",
    description:
      "Work together to maintain your spaceship—but beware, impostors lurk among your crewmates.",
    rating: "4.3",
    playerCount: "500M+",
    releaseYear: 2018n,
    coverColor: "#C51111",
  },
  {
    id: 9n,
    title: "League of Legends",
    genre: "MOBA",
    description:
      "Two teams of five champions compete to destroy the opposing Nexus in this iconic MOBA.",
    rating: "4.4",
    playerCount: "150M+",
    releaseYear: 2009n,
    coverColor: "#C89B3C",
  },
  {
    id: 10n,
    title: "Counter-Strike 2",
    genre: "FPS",
    description:
      "The next evolution of Counter-Strike with enhanced graphics and gameplay mechanics.",
    rating: "4.5",
    playerCount: "35M+",
    releaseYear: 2023n,
    coverColor: "#F5A623",
  },
  {
    id: 11n,
    title: "Grand Theft Auto V",
    genre: "Action",
    description:
      "A sprawling open-world crime epic with three protagonists and an endless world to explore.",
    rating: "4.7",
    playerCount: "185M+",
    releaseYear: 2013n,
    coverColor: "#3DB7FF",
  },
  {
    id: 12n,
    title: "The Witcher 3",
    genre: "RPG",
    description:
      "A story-driven open world RPG set in a visually stunning fantasy universe—your choices matter.",
    rating: "4.9",
    playerCount: "50M+",
    releaseYear: 2015n,
    coverColor: "#C0C0C0",
  },
  {
    id: 13n,
    title: "Apex Legends",
    genre: "Battle Royale",
    description:
      "Squad-based battle royale with hero abilities, fast movement, and precise gunplay.",
    rating: "4.5",
    playerCount: "130M+",
    releaseYear: 2019n,
    coverColor: "#CF4400",
  },
  {
    id: 14n,
    title: "Overwatch 2",
    genre: "FPS",
    description:
      "A team-based action game where diverse heroes compete across the globe in thrilling 5v5 battles.",
    rating: "4.1",
    playerCount: "35M+",
    releaseYear: 2022n,
    coverColor: "#FA9C1E",
  },
  {
    id: 15n,
    title: "God of War",
    genre: "Action",
    description:
      "Kratos and his son Atreus journey through Norse mythology in an emotional action-adventure epic.",
    rating: "4.9",
    playerCount: "23M+",
    releaseYear: 2018n,
    coverColor: "#8B0000",
  },
  {
    id: 16n,
    title: "Dark Souls III",
    genre: "Action RPG",
    description:
      "Face overwhelming odds in this notoriously challenging yet deeply rewarding dark fantasy RPG.",
    rating: "4.8",
    playerCount: "8M+",
    releaseYear: 2016n,
    coverColor: "#555555",
  },
  {
    id: 17n,
    title: "Red Dead Redemption 2",
    genre: "Adventure",
    description:
      "An epic tale of life in America at the dawn of the modern age set in an open world frontier.",
    rating: "4.9",
    playerCount: "45M+",
    releaseYear: 2018n,
    coverColor: "#8B4513",
  },
  {
    id: 18n,
    title: "Hades",
    genre: "Roguelike",
    description:
      "Defy the god of death in this rogue-like dungeon crawler from the makers of Bastion and Transistor.",
    rating: "4.9",
    playerCount: "5M+",
    releaseYear: 2020n,
    coverColor: "#CC0033",
  },
  {
    id: 19n,
    title: "Hollow Knight",
    genre: "Metroidvania",
    description:
      "Explore a vast underground kingdom of insects in this challenging hand-crafted action adventure.",
    rating: "4.8",
    playerCount: "8M+",
    releaseYear: 2017n,
    coverColor: "#4B6584",
  },
  {
    id: 20n,
    title: "Sekiro: Shadows Die Twice",
    genre: "Action",
    description:
      "Master the art of the samurai and ninja in feudal Japan in this intense FromSoftware title.",
    rating: "4.8",
    playerCount: "6M+",
    releaseYear: 2019n,
    coverColor: "#E74C3C",
  },
  {
    id: 21n,
    title: "Monster Hunter World",
    genre: "Action RPG",
    description:
      "Hunt massive monsters in a living, breathing ecosystem with friends or solo.",
    rating: "4.7",
    playerCount: "21M+",
    releaseYear: 2018n,
    coverColor: "#E67E22",
  },
  {
    id: 22n,
    title: "Call of Duty: Warzone",
    genre: "Battle Royale",
    description:
      "A free-to-play battle royale experience with millions of players dropping into Verdansk.",
    rating: "4.3",
    playerCount: "100M+",
    releaseYear: 2020n,
    coverColor: "#2C3E50",
  },
  {
    id: 23n,
    title: "Destiny 2",
    genre: "FPS",
    description:
      "A free-to-play online multiplayer FPS with deep RPG elements and stunning sci-fi worlds.",
    rating: "4.4",
    playerCount: "40M+",
    releaseYear: 2017n,
    coverColor: "#2980B9",
  },
  {
    id: 24n,
    title: "Resident Evil Village",
    genre: "Horror",
    description:
      "Ethan Winters faces twisted enemies in a hauntingly atmospheric European village filled with nightmarish creatures.",
    rating: "4.7",
    playerCount: "9M+",
    releaseYear: 2021n,
    coverColor: "#1A1A2E",
  },
];

function priceToAmountCents(price: string): number {
  if (price === "Free") return 0;
  return Math.round(Number.parseFloat(price.replace("$", "")) * 100);
}

function getGenreColor(genre: string) {
  return GENRE_COLORS[genre] ?? "#7C8794";
}

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

function GameCardSkeleton() {
  return (
    <div className="gaming-card overflow-hidden">
      <Skeleton className="h-44 w-full" style={{ background: "#1E2D3D" }} />
      <div className="p-5 space-y-3">
        <Skeleton className="h-5 w-3/4" style={{ background: "#1E2D3D" }} />
        <Skeleton className="h-4 w-1/3" style={{ background: "#1E2D3D" }} />
        <Skeleton className="h-12 w-full" style={{ background: "#1E2D3D" }} />
        <div className="flex justify-between">
          <Skeleton className="h-4 w-16" style={{ background: "#1E2D3D" }} />
          <Skeleton className="h-4 w-16" style={{ background: "#1E2D3D" }} />
        </div>
      </div>
    </div>
  );
}

function PriceBadge({ price }: { price: string }) {
  const isFree = price === "Free";
  return (
    <span
      className="text-sm font-bold"
      style={{ color: isFree ? "#22C55E" : "#F5C84B" }}
    >
      {price}
    </span>
  );
}

function GameCard({ game, onClick }: { game: Game; onClick: () => void }) {
  const genreColor = getGenreColor(game.genre);
  const rating = Number.parseFloat(game.rating);
  const releaseYear = Number(game.releaseYear);
  const coverImage = GAME_IMAGES[game.title];
  const price = GAME_PRICES[game.title] ?? "$9.99";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className="gaming-card overflow-hidden group cursor-pointer hover:border-blue-500/40 transition-all duration-300"
      data-ocid="games.item.1"
    >
      {/* Cover image or gradient fallback */}
      <div className="relative h-44 overflow-hidden">
        {coverImage ? (
          <img
            src={coverImage}
            alt={game.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${game.coverColor}30, ${game.coverColor}10)`,
            }}
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(circle at 30% 40%, ${game.coverColor}80 0%, transparent 60%)`,
              }}
            />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,18,28,0.85) 0%, transparent 55%)",
          }}
        />
        <div
          className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold"
          style={{
            background: "rgba(0,0,0,0.6)",
            color: "#F5C84B",
            backdropFilter: "blur(4px)",
          }}
        >
          <Star size={11} fill="#F5C84B" />
          {rating.toFixed(1)}
        </div>
        <div className="absolute bottom-3 left-3">
          <span
            className="inline-block category-badge"
            style={{
              background: `${genreColor}25`,
              color: genreColor,
              border: `1px solid ${genreColor}50`,
              backdropFilter: "blur(4px)",
            }}
          >
            {game.genre}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-white group-hover:text-blue-300 transition-colors leading-tight mb-2">
          {game.title}
        </h3>
        <p className="text-sm line-clamp-2 mb-4" style={{ color: "#9AA8B6" }}>
          {game.description}
        </p>
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-3 text-xs"
            style={{ color: "#7C8794" }}
          >
            <div className="flex items-center gap-1">
              <Users size={12} />
              <span>{game.playerCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>{releaseYear}</span>
            </div>
          </div>
          <PriceBadge price={price} />
        </div>
      </div>
    </motion.div>
  );
}

function GameDetailModal({
  game,
  open,
  onClose,
}: {
  game: Game | null;
  open: boolean;
  onClose: () => void;
}) {
  const { mutateAsync: createCheckout, isPending } = useCreateCheckoutSession();

  if (!game) return null;

  const genreColor = getGenreColor(game.genre);
  const rating = Number.parseFloat(game.rating);
  const releaseYear = Number(game.releaseYear);
  const coverImage = GAME_IMAGES[game.title];
  const price = GAME_PRICES[game.title] ?? "$9.99";
  const isFree = price === "Free";
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const handleBuy = async () => {
    if (isFree) return;
    const amountCents = priceToAmountCents(price);
    try {
      const origin = window.location.origin;
      const url = await createCheckout({
        items: [{ name: game.title, amount: amountCents, quantity: 1n }],
        successUrl: `${origin}/payment-success`,
        cancelUrl: `${origin}/payment-failure`,
      });
      if (url) {
        window.location.href = url;
      }
    } catch (e) {
      console.error("Checkout failed", e);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="p-0 overflow-hidden max-w-lg border-0"
        style={{
          background: "#0A121C",
          border: "1px solid #2A3543",
          borderRadius: "12px",
        }}
        data-ocid="games.dialog"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full transition-colors"
          style={{
            background: "rgba(0,0,0,0.6)",
            color: "#9AA8B6",
            border: "1px solid #2A3543",
          }}
          data-ocid="games.close_button"
        >
          <X size={14} />
        </button>

        <div className="relative h-56 overflow-hidden">
          {coverImage ? (
            <img
              src={coverImage}
              alt={game.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                background: `linear-gradient(135deg, ${game.coverColor}40, ${game.coverColor}10)`,
              }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #0A121C 0%, transparent 50%)",
            }}
          />
          <div className="absolute bottom-4 left-4">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: `${genreColor}25`,
                color: genreColor,
                border: `1px solid ${genreColor}60`,
                backdropFilter: "blur(4px)",
              }}
            >
              {game.genre}
            </span>
          </div>
        </div>

        <div className="px-6 pb-6 pt-2">
          <DialogHeader className="mb-3">
            <DialogTitle className="text-xl font-bold text-white text-left">
              {game.title}
            </DialogTitle>
          </DialogHeader>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {stars.map((s) => (
                  <Star
                    key={s}
                    size={15}
                    fill={s <= Math.round(rating) ? "#F5C84B" : "transparent"}
                    stroke="#F5C84B"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "#F5C84B" }}
              >
                {rating.toFixed(1)}
              </span>
            </div>
            <span
              className="text-xl font-bold"
              style={{ color: isFree ? "#22C55E" : "#F5C84B" }}
            >
              {price}
            </span>
          </div>

          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: "#9AA8B6" }}
          >
            {game.description}
          </p>

          <div
            className="flex items-center justify-around py-3 rounded-lg mb-5"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid #2A3543",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <div
                className="flex items-center gap-1.5"
                style={{ color: "#7C8794" }}
              >
                <Users size={14} />
                <span className="text-xs uppercase tracking-wide">Players</span>
              </div>
              <span className="text-sm font-semibold text-white">
                {game.playerCount}
              </span>
            </div>
            <div className="w-px h-8" style={{ background: "#2A3543" }} />
            <div className="flex flex-col items-center gap-1">
              <div
                className="flex items-center gap-1.5"
                style={{ color: "#7C8794" }}
              >
                <Calendar size={14} />
                <span className="text-xs uppercase tracking-wide">
                  Released
                </span>
              </div>
              <span className="text-sm font-semibold text-white">
                {releaseYear}
              </span>
            </div>
          </div>

          {/* CTA button */}
          {isFree ? (
            <button
              type="button"
              className="w-full py-3 rounded-lg font-bold text-sm transition-all"
              style={{ background: "#22C55E", color: "white" }}
              data-ocid="games.primary_button"
            >
              ▶ Play Free
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBuy}
              disabled={isPending}
              className="w-full py-3 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: "#2F7DFF", color: "white" }}
              data-ocid="games.primary_button"
            >
              {isPending ? (
                <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <ShoppingCart size={16} />
              )}
              {isPending ? "Redirecting..." : `Buy Now — ${price}`}
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface GamesProps {
  onNavigate: (path: string) => void;
}

export default function Games({ onNavigate: _onNavigate }: GamesProps) {
  const { data: gamesData, isLoading, isError } = useGames();
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  // Always display fallback data when backend hasn't loaded games yet
  const games = gamesData && gamesData.length > 0 ? gamesData : FALLBACK_GAMES;

  const genres = [
    "All",
    ...Array.from(new Set(games.map((g) => g.genre))).sort(),
  ];

  const filtered = games.filter((g) => {
    const matchesSearch =
      search === "" ||
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.description.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre === "All" || g.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-1">Games Library</h1>
        <p style={{ color: "#9AA8B6" }}>
          Explore our curated collection of {games.length} games discussed by
          the community
        </p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "#7C8794" }}
          />
          <Input
            placeholder="Search games..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-transparent border-[#2A3543] text-white placeholder:text-[#7C8794] focus-visible:ring-blue-500"
            data-ocid="games.search_input"
          />
        </div>
      </div>

      <div
        className="flex items-center gap-2 flex-wrap mb-8"
        data-ocid="games.tab"
      >
        {genres.map((genre) => (
          <button
            type="button"
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
            style={{
              background:
                selectedGenre === genre ? "#2F7DFF" : "rgba(255,255,255,0.05)",
              color: selectedGenre === genre ? "white" : "#9AA8B6",
              border:
                selectedGenre === genre
                  ? "1px solid #2F7DFF"
                  : "1px solid #2A3543",
            }}
          >
            {genre}
          </button>
        ))}
      </div>

      {isError && (
        <div className="text-center py-4 mb-4" data-ocid="games.error_state">
          <p className="text-xs" style={{ color: "#F59E0B" }}>
            ⚠ Could not sync with server — showing cached games
          </p>
        </div>
      )}

      {isLoading && gamesData === undefined && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          data-ocid="games.loading_state"
        >
          {SKELETON_KEYS.map((k) => (
            <GameCardSkeleton key={k} />
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div
          className="text-center py-20 gaming-card"
          data-ocid="games.empty_state"
        >
          <p className="text-white font-semibold mb-1">No games found</p>
          <p style={{ color: "#9AA8B6" }}>
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
        >
          {filtered.map((game) => (
            <GameCard
              key={Number(game.id)}
              game={game}
              onClick={() => setSelectedGame(game)}
            />
          ))}
        </motion.div>
      )}

      <GameDetailModal
        game={selectedGame}
        open={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
