import { AgYoungProfile, agYoungMetadata } from "@/components/sites/vlr-gg-30a6d823/player-66427-toosy-30d-159d27bd/AgYoungProfile";

const player = { handle: "Topone", name: "王峥宇", portrait: "/players/topone.jpg" };

export const metadata = agYoungMetadata(player);

export default function ToponePlayerPage() {
  return <AgYoungProfile {...player} />;
}
