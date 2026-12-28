import { AgYoungProfile, agYoungMetadata } from "@/components/sites/vlr-gg-30a6d823/player-66427-toosy-30d-159d27bd/AgYoungProfile";

const player = { handle: "JunGe", name: "彭子骏", portrait: null };

export const metadata = agYoungMetadata(player);

export default function JunGePlayerPage() {
  return <AgYoungProfile {...player} />;
}
