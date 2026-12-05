import { weddingInfo } from "./wedding";

export type Story = {
  id: "dating" | "proposal" | "marriage";
  year: string;
  image?: { src: string; width: number; height: number };
};

export const storyTimeline: Story[] = [
  {
    id: "dating",
    year: "2020.12.26",
    image: { src: "/gallery/20210103.jpg", width: 1108, height: 1478 },
  },
  {
    id: "proposal",
    year: "2025.12.27",
    image: { src: "/gallery/20251227.jpg", width: 1179, height: 2080 },
  },
  {
    id: "marriage",
    year: weddingInfo.storyDate,
    image: { src: "/gallery/marry_photo.jpg", width: 3024, height: 4032 },
  },
];
