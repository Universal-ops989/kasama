import type { StaticImageData } from "next/image";

import heroCollaboration from "@/assets/images/hero-collaboration.jpg";
import handsTogether from "@/assets/images/hands-together.jpg";
import bgHikersSummit from "@/assets/images/bg-hikers-summit.jpg";
import bgOfficeLaugh from "@/assets/images/bg-office-laugh.jpg";
import bgOfficeBlazer from "@/assets/images/bg-office-blazer.jpg";
import bgHeadsetLaptop from "@/assets/images/bg-headset-laptop.jpg";
import bgVideoMeeting from "@/assets/images/bg-video-meeting.jpg";
import bgHeadsetDesk from "@/assets/images/bg-headset-desk.jpg";
import bgDataReview from "@/assets/images/bg-data-review.jpg";
import foodSpices from "@/assets/images/food-spices.jpg";
import foodBowl from "@/assets/images/food-bowl.jpg";
import natureLandscape from "@/assets/images/nature-landscape.jpg";
import natureFlowers from "@/assets/images/nature-flowers.jpg";
import constructionSkyscrapers from "@/assets/images/construction-skyscrapers.jpg";
import constructionTeam from "@/assets/images/construction-team.jpg";
import constructionBlueprint from "@/assets/images/construction-blueprint.jpg";
import workspaceDesk from "@/assets/images/workspace-desk.jpg";
import planningNotebook from "@/assets/images/planning-notebook.jpg";
import remoteCollaborators from "@/assets/images/remote-collaborators.jpg";
import horizonTogether from "@/assets/images/horizon-together.jpg";
import conversation from "@/assets/images/conversation.jpg";
import teamTable from "@/assets/images/team-table.jpg";
import seedling from "@/assets/images/seedling.jpg";
import foodCuttingBoard from "@/assets/images/food-cutting-board.jpg";
import foodMarket from "@/assets/images/food-market.jpg";
import foodSharedPlates from "@/assets/images/food-shared-plates.jpg";
import foodCookingTogether from "@/assets/images/food-cooking-together.jpg";
import natureForest from "@/assets/images/nature-forest.jpg";
import natureWaterfall from "@/assets/images/nature-waterfall.jpg";
import natureTree from "@/assets/images/nature-tree.jpg";
import natureRiverValley from "@/assets/images/nature-river-valley.jpg";
import constructionRebarCrew from "@/assets/images/construction-rebar-crew.jpg";
import constructionSiteTeam from "@/assets/images/construction-site-team.jpg";
import constructionElectrician from "@/assets/images/construction-electrician.jpg";

export type SiteImage = { src: StaticImageData; alt: string };

/**
 * Central image registry. Photography is from Unsplash (free to use under the
 * Unsplash License). Swap any file in src/assets/images to rebrand.
 */
export const images = {
  heroCollaboration: {
    src: heroCollaboration,
    alt: "Four colleagues gathered around a laptop, smiling as they work through a problem together",
  },
  /* Homepage hero background slideshow (Pexels License). */
  bgHikersSummit: {
    src: bgHikersSummit,
    alt: "A team of hikers climbing a snowy mountain together under a clear blue sky",
  },
  bgOfficeLaugh: {
    src: bgOfficeLaugh,
    alt: "A smiling professional in a white blazer working on her laptop in a bright office",
  },
  bgOfficeBlazer: {
    src: bgOfficeBlazer,
    alt: "A professional in a cream suit working at a laptop in a minimal white office",
  },
  bgHeadsetLaptop: {
    src: bgHeadsetLaptop,
    alt: "A smiling assistant wearing headphones and glasses working on her laptop",
  },
  bgVideoMeeting: {
    src: bgVideoMeeting,
    alt: "A team in a meeting room talking with a remote colleague on a large video screen",
  },
  bgHeadsetDesk: {
    src: bgHeadsetDesk,
    alt: "A remote assistant wearing headphones working at a tidy home office desk",
  },
  bgDataReview: {
    src: bgDataReview,
    alt: "A team reviewing charts on a large screen during a meeting",
  },
  handsTogether: {
    src: handsTogether,
    alt: "Several hands linked together at the wrist, forming a single connected shape",
  },
  foodSpices: {
    src: foodSpices,
    alt: "An overhead spread of different spices, chilies, garlic and herbs arranged on a pale table",
  },
  foodBowl: {
    src: foodBowl,
    alt: "A colorful bowl combining avocado, tomatoes, chickpeas, greens and roasted vegetables",
  },
  natureLandscape: {
    src: natureLandscape,
    alt: "Green hills, cliffs, mist and a sunrise sky meeting in a single landscape",
  },
  natureFlowers: {
    src: natureFlowers,
    alt: "Bright orange poppies growing among green stems under a blue sky",
  },
  constructionSkyscrapers: {
    src: constructionSkyscrapers,
    alt: "Looking up at glass skyscrapers rising toward the sky",
  },
  constructionTeam: {
    src: constructionTeam,
    alt: "Construction workers in safety gear coordinating on a building site from above",
  },
  constructionBlueprint: {
    src: constructionBlueprint,
    alt: "An architect drawing on a large blueprint",
  },
  workspaceDesk: {
    src: workspaceDesk,
    alt: "A tidy home office desk with a laptop, monitor and plants",
  },
  planningNotebook: {
    src: planningNotebook,
    alt: "A hand writing a checklist in a notebook",
  },
  remoteCollaborators: {
    src: remoteCollaborators,
    alt: "Two people working together at a computer in a shared workspace",
  },
  horizonTogether: {
    src: horizonTogether,
    alt: "A group of friends sitting side by side with arms around each other, looking out at the horizon",
  },
  conversation: {
    src: conversation,
    alt: "Two people in conversation across a desk with a laptop",
  },
  teamTable: {
    src: teamTable,
    alt: "A team working on laptops around a long shared table",
  },
  seedling: {
    src: seedling,
    alt: "A small green seedling growing against a white background",
  },
  foodCuttingBoard: {
    src: foodCuttingBoard,
    alt: "Avocado, cherry tomatoes, eggs, mushrooms, spinach and spring onions laid out on a wooden cutting board",
  },
  foodMarket: {
    src: foodMarket,
    alt: "A market stall piled high with many kinds of fruit and vegetables",
  },
  foodSharedPlates: {
    src: foodSharedPlates,
    alt: "Three different dishes shared on a table, scattered with herbs, chilies and cashews",
  },
  foodCookingTogether: {
    src: foodCookingTogether,
    alt: "Two people cooking together in a bright kitchen, one stirring a pot while the other reads the recipe",
  },
  natureForest: {
    src: natureForest,
    alt: "Sunlight falling through tall trees onto a forest path",
  },
  natureWaterfall: {
    src: natureWaterfall,
    alt: "A tall waterfall under a stone footbridge, surrounded by moss and ferns",
  },
  natureTree: {
    src: natureTree,
    alt: "A single broad tree standing in a grassy field under a blue sky",
  },
  natureRiverValley: {
    src: natureRiverValley,
    alt: "A river running past pine trees toward granite cliffs at dusk",
  },
  constructionRebarCrew: {
    src: constructionRebarCrew,
    alt: "Construction workers in harnesses working on tall steel rebar columns",
  },
  constructionSiteTeam: {
    src: constructionSiteTeam,
    alt: "A group of workers in hard hats and safety vests standing together on a large building site",
  },
  constructionElectrician: {
    src: constructionElectrician,
    alt: "An electrician in a hard hat and gloves working on a wiring panel",
  },
} satisfies Record<string, SiteImage>;
