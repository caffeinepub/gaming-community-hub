import Array "mo:base/Array";
import Iter "mo:base/Iter";
import Nat "mo:base/Nat";
import Text "mo:base/Text";

actor {

  type Game = {
    id : Nat;
    title : Text;
    genre : Text;
    description : Text;
    rating : Text;
    playerCount : Text;
    releaseYear : Nat;
    coverColor : Text;
  };

  type ForumPost = {
    id : Nat;
    title : Text;
    content : Text;
    category : Text;
    author : Text;
    replies : Nat;
    views : Nat;
    createdAt : Text;
  };

  type Stats = {
    totalGames : Nat;
    totalPosts : Nat;
  };

  stable var games : [Game] = [
    { id = 1; title = "Elden Ring"; genre = "RPG"; description = "An open-world action RPG set in the Lands Between, crafted by FromSoftware and George R.R. Martin."; rating = "9.5"; playerCount = "20M+"; releaseYear = 2022; coverColor = "#8B5CF6" },
    { id = 2; title = "Minecraft"; genre = "Sandbox"; description = "Build, explore, and survive in an infinite procedurally generated world. The best-selling game of all time."; rating = "9.2"; playerCount = "140M+"; releaseYear = 2011; coverColor = "#22C55E" },
    { id = 3; title = "Valorant"; genre = "FPS"; description = "A tactical 5v5 character-based shooter where precise gunplay meets unique agent abilities."; rating = "8.8"; playerCount = "25M+"; releaseYear = 2020; coverColor = "#EF4444" },
    { id = 4; title = "Cyberpunk 2077"; genre = "Action RPG"; description = "An open-world RPG set in the dystopian Night City, featuring deep narrative and cyberpunk aesthetics."; rating = "8.6"; playerCount = "25M+"; releaseYear = 2020; coverColor = "#F59E0B" },
    { id = 5; title = "Zelda: Breath of the Wild"; genre = "Adventure"; description = "Explore a vast open Hyrule with complete freedom in this revolutionary open-world adventure."; rating = "9.7"; playerCount = "30M+"; releaseYear = 2017; coverColor = "#3DB7FF" },
    { id = 6; title = "Fortnite"; genre = "Battle Royale"; description = "Drop onto an island with 99 other players and be the last one standing in this iconic battle royale."; rating = "8.0"; playerCount = "350M+"; releaseYear = 2017; coverColor = "#8B5CF6" },
    { id = 7; title = "Stardew Valley"; genre = "Simulation"; description = "Escape to the countryside and build the farm of your dreams in this beloved indie farming RPG."; rating = "9.3"; playerCount = "20M+"; releaseYear = 2016; coverColor = "#22C55E" },
    { id = 8; title = "Among Us"; genre = "Social Deduction"; description = "Work together to complete tasks — or deceive your crewmates as the imposter in this viral social game."; rating = "8.2"; playerCount = "500M+"; releaseYear = 2018; coverColor = "#EC4899" },
    { id = 9; title = "League of Legends"; genre = "MOBA"; description = "Battle in the iconic 5v5 MOBA on Summoner's Rift with over 160 champions and a thriving esports scene."; rating = "8.7"; playerCount = "150M+"; releaseYear = 2009; coverColor = "#3DB7FF" },
    { id = 10; title = "Counter-Strike 2"; genre = "FPS"; description = "The world's most played competitive FPS. Precision aiming and tactical team play define this timeless shooter."; rating = "9.0"; playerCount = "35M+"; releaseYear = 2023; coverColor = "#F59E0B" },
    { id = 11; title = "Grand Theft Auto V"; genre = "Action"; description = "Explore the massive open world of Los Santos across a gripping heist-driven story with three protagonists."; rating = "9.1"; playerCount = "170M+"; releaseYear = 2013; coverColor = "#22C55E" },
    { id = 12; title = "The Witcher 3"; genre = "RPG"; description = "Play as Geralt of Rivia in a stunning dark fantasy world filled with choice-driven quests and monster hunts."; rating = "9.8"; playerCount = "50M+"; releaseYear = 2015; coverColor = "#8B5CF6" },
    { id = 13; title = "Apex Legends"; genre = "Battle Royale"; description = "A fast-paced hero battle royale with unique legend abilities, fluid movement, and squad-based combat."; rating = "8.5"; playerCount = "130M+"; releaseYear = 2019; coverColor = "#EF4444" },
    { id = 14; title = "Overwatch 2"; genre = "FPS"; description = "Team-based hero shooter with colorful characters, diverse abilities, and action-packed 5v5 gameplay."; rating = "8.1"; playerCount = "35M+"; releaseYear = 2022; coverColor = "#F2994A" },
    { id = 15; title = "God of War"; genre = "Action RPG"; description = "Kratos and his son Atreus journey through Norse mythology in this emotional, cinematic action epic."; rating = "9.6"; playerCount = "23M+"; releaseYear = 2018; coverColor = "#EF4444" },
    { id = 16; title = "Dark Souls III"; genre = "RPG"; description = "A punishing yet rewarding dark fantasy action RPG demanding patience, skill, and exploration."; rating = "9.0"; playerCount = "10M+"; releaseYear = 2016; coverColor = "#7C8794" },
    { id = 17; title = "Red Dead Redemption 2"; genre = "Action"; description = "An epic tale of outlaws in the dying age of the American frontier. Stunning open world with unmatched story depth."; rating = "9.7"; playerCount = "45M+"; releaseYear = 2018; coverColor = "#B45309" },
    { id = 18; title = "Hades"; genre = "Roguelike"; description = "Battle out of the Underworld as the immortal prince. Each run is different in this critically acclaimed roguelike."; rating = "9.5"; playerCount = "8M+"; releaseYear = 2020; coverColor = "#7C3AED" },
    { id = 19; title = "Hollow Knight"; genre = "Metroidvania"; description = "Explore a vast underground insect kingdom in this beautifully hand-crafted 2D action adventure."; rating = "9.4"; playerCount = "5M+"; releaseYear = 2017; coverColor = "#1D4ED8" },
    { id = 20; title = "Sekiro: Shadows Die Twice"; genre = "Action"; description = "Master the art of the shinobi in feudal Japan. A precise and brutal combat system demands perfection."; rating = "9.3"; playerCount = "10M+"; releaseYear = 2019; coverColor = "#DC2626" },
    { id = 21; title = "Monster Hunter World"; genre = "RPG"; description = "Hunt massive creatures across lush ecosystems. Craft armor from your kills and grow ever more powerful."; rating = "8.9"; playerCount = "21M+"; releaseYear = 2018; coverColor = "#16A34A" },
    { id = 22; title = "Call of Duty: Warzone"; genre = "Battle Royale"; description = "Drop into Verdansk and fight to be the last squad standing in this massive free-to-play battle royale."; rating = "8.3"; playerCount = "100M+"; releaseYear = 2020; coverColor = "#374151" },
    { id = 23; title = "Destiny 2"; genre = "FPS"; description = "A free-to-play online shooter where Guardians wield the power of Light against alien threats across the solar system."; rating = "8.4"; playerCount = "40M+"; releaseYear = 2017; coverColor = "#1E40AF" },
    { id = 24; title = "Resident Evil Village"; genre = "Horror"; description = "Survive a terrifying village filled with monsters and the iconic Lady Dimitrescu in this first-person survival horror."; rating = "8.8"; playerCount = "9M+"; releaseYear = 2021; coverColor = "#7F1D1D" },
  ];

  stable var posts : [ForumPost] = [
    { id = 1; title = "Best strategies for ranked play in Season 12"; content = "With Season 12 launching last week, the meta has shifted significantly. Here are some strategies that have been working well for me in high-elo ranked games."; category = "Strategy"; author = "ProGamer99"; replies = 47; views = 1284; createdAt = "3 days ago" },
    { id = 2; title = "Major esports tournament results thread"; content = "The World Championship finals just concluded! Team Alpha came back from a 0-2 deficit to win 3-2 in a stunning reverse sweep."; category = "Esports"; author = "EsportsWatcher"; replies = 128; views = 5621; createdAt = "1 day ago" },
    { id = 3; title = "New patch notes analysis — what changed?"; content = "Patch 14.3 dropped today with some significant balance changes to support items and key character adjustments."; category = "News"; author = "DataAnalyst"; replies = 83; views = 3190; createdAt = "6 hours ago" },
    { id = 4; title = "Introduce yourself to the community!"; content = "New to GamingHub? This is the perfect place to say hi and find friends who play the same games."; category = "General"; author = "CommunityMod"; replies = 312; views = 12450; createdAt = "2 weeks ago" },
  ];

  stable var nextPostId : Nat = 5;

  public query func getGames() : async [Game] {
    games
  };

  public query func getForumPosts() : async [ForumPost] {
    posts
  };

  public func addForumPost(title : Text, content : Text, category : Text, author : Text) : async ForumPost {
    let post : ForumPost = {
      id = nextPostId;
      title = title;
      content = content;
      category = category;
      author = author;
      replies = 0;
      views = 0;
      createdAt = "just now";
    };
    posts := Array.append(posts, [post]);
    nextPostId += 1;
    post
  };

  public func incrementPostViews(postId : Nat) : async () {
    posts := Array.map<ForumPost, ForumPost>(posts, func(p) {
      if (p.id == postId) {
        { id = p.id; title = p.title; content = p.content; category = p.category; author = p.author; replies = p.replies; views = p.views + 1; createdAt = p.createdAt }
      } else { p }
    });
  };

  public query func getStats() : async Stats {
    { totalGames = games.size(); totalPosts = posts.size() }
  };

};
