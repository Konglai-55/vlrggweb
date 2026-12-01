import { AgYoungProfile, agYoungMetadata } from "@/components/sites/vlr-gg-30a6d823/player-66427-toosy-30d-159d27bd/AgYoungProfile";

const player = { handle: "SayLess", name: "沈爱海", portrait: "/players/sayless.jpg" };

export const metadata = agYoungMetadata(player);

export default function SayLessPlayerPage() {
  return <AgYoungProfile {...player} />;
}
