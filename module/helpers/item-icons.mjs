import { MAGIC_ICON_CATALOG } from "./magic-icons.mjs";

/** Shared SVG silhouette catalog used by item creation and item editing. */
export const ITEM_ICON_CATALOG = [
  {
    "type": "container",
    "name": "Koffer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/treasure-chest.svg",
    "slug": "container"
  },
  {
    "type": "weapon",
    "name": "Schwert",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/sword.svg",
    "slug": "sword"
  },
  {
    "type": "weapon",
    "name": "Dolch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/dagger.svg",
    "slug": "dagger"
  },
  {
    "type": "weapon",
    "name": "Pistole",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pistol.svg",
    "slug": "pistol"
  },
  {
    "type": "weapon",
    "name": "Revolver",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/revolver.svg",
    "slug": "revolver"
  },
  {
    "type": "weapon",
    "name": "Bogen",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bow.svg",
    "slug": "bow"
  },
  {
    "type": "weapon",
    "name": "Axt",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/axe.svg",
    "slug": "axe"
  },
  {
    "type": "weapon",
    "name": "Speer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/spear.svg",
    "slug": "spear"
  },
  {
    "type": "weapon",
    "name": "Streitkolben",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/mace.svg",
    "slug": "mace"
  },
  {
    "type": "weapon",
    "name": "Armbrust",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/crossbow.svg",
    "slug": "crossbow"
  },
  {
    "type": "weapon",
    "name": "Pfeil",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/arrow.svg",
    "slug": "arrow"
  },
  {
    "type": "weapon",
    "name": "Rapier",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/rapier.svg",
    "slug": "rapier"
  },
  {
    "type": "weapon",
    "name": "Kriegshammer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/war-hammer.svg",
    "slug": "war-hammer"
  },
  {
    "type": "weapon",
    "name": "Muskete",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/musket.svg",
    "slug": "musket"
  },
  {
    "type": "weapon",
    "name": "Messer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/knife.svg",
    "slug": "knife"
  },
  {
    "type": "weapon",
    "name": "Schleuder",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/slingshot.svg",
    "slug": "slingshot"
  },
  {
    "type": "consumable",
    "name": "Trank",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/potion.svg",
    "slug": "potion"
  },
  {
    "type": "consumable",
    "name": "Phiole",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/vial.svg",
    "slug": "vial"
  },
  {
    "type": "consumable",
    "name": "Erste Hilfe",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bandage.svg",
    "slug": "bandage"
  },
  {
    "type": "consumable",
    "name": "Nahrung",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/food.svg",
    "slug": "food"
  },
  {
    "type": "armor",
    "name": "Schild",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/shield.svg",
    "slug": "shield"
  },
  {
    "type": "armor",
    "name": "Helm",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/helmet.svg",
    "slug": "helmet"
  },
  {
    "type": "armor",
    "name": "Brustpanzer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/chest-armor.svg",
    "slug": "chest-armor"
  },
  {
    "type": "armor",
    "name": "Handschuh",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/gauntlet.svg",
    "slug": "gauntlet"
  },
  {
    "type": "armor",
    "name": "Stiefel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/boots.svg",
    "slug": "boots"
  },
  {
    "type": "armor",
    "name": "Lederrüstung",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/leather-armor.svg",
    "slug": "leather-armor"
  },
  {
    "type": "armor",
    "name": "Kettenrüstung",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/chainmail.svg",
    "slug": "chainmail"
  },
  {
    "type": "armor",
    "name": "Umhang",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/cloak.svg",
    "slug": "cloak"
  },
  {
    "type": "tool",
    "name": "Hammer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/hammer-tool.svg",
    "slug": "hammer-tool"
  },
  {
    "type": "tool",
    "name": "Schraubenschlüssel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/wrench.svg",
    "slug": "wrench"
  },
  {
    "type": "tool",
    "name": "Zange",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pliers.svg",
    "slug": "pliers"
  },
  {
    "type": "tool",
    "name": "Säge",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/saw.svg",
    "slug": "saw"
  },
  {
    "type": "tool",
    "name": "Schere",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/scissors.svg",
    "slug": "scissors"
  },
  {
    "type": "tool",
    "name": "Dietrich",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/lockpick.svg",
    "slug": "lockpick"
  },
  {
    "type": "tool",
    "name": "Feuerzange",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/tongs.svg",
    "slug": "tongs"
  },
  {
    "type": "tool",
    "name": "Laterne",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/lantern.svg",
    "slug": "lantern"
  },
  {
    "type": "item",
    "name": "Schlüssel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/key.svg",
    "slug": "key"
  },
  {
    "type": "item",
    "name": "Schriftrolle",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/scroll.svg",
    "slug": "scroll"
  },
  {
    "type": "item",
    "name": "Brief",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/letter.svg",
    "slug": "letter"
  },
  {
    "type": "item",
    "name": "Buch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/book.svg",
    "slug": "book"
  },
  {
    "type": "item",
    "name": "Karte",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/map.svg",
    "slug": "map"
  },
  {
    "type": "item",
    "name": "Münze",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/coin.svg",
    "slug": "coin"
  },
  {
    "type": "item",
    "name": "Beutel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pouch.svg",
    "slug": "pouch"
  },
  {
    "type": "item",
    "name": "Ring",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/ring.svg",
    "slug": "ring"
  },
  {
    "type": "item",
    "name": "Edelstein",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/gem.svg",
    "slug": "gem"
  },
  {
    "type": "weapon",
    "name": "Flegel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/flail.svg",
    "slug": "flail"
  },
  {
    "type": "weapon",
    "name": "Kampfstab",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/quarterstaff.svg",
    "slug": "quarterstaff"
  },
  {
    "type": "weapon",
    "name": "Peitsche",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/whip.svg",
    "slug": "whip"
  },
  {
    "type": "weapon",
    "name": "Wurfmesser",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/throwing-knife.svg",
    "slug": "throwing-knife"
  },
  {
    "type": "weapon",
    "name": "Wurfpfeil",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/dart.svg",
    "slug": "dart"
  },
  {
    "type": "weapon",
    "name": "Kriegspickel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/war-pick.svg",
    "slug": "war-pick"
  },
  {
    "type": "weapon",
    "name": "Wurfspeer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/javelin.svg",
    "slug": "javelin"
  },
  {
    "type": "consumable",
    "name": "Medizin",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/medicine-jar.svg",
    "slug": "medicine-jar"
  },
  {
    "type": "consumable",
    "name": "Gift",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/poison.svg",
    "slug": "poison"
  },
  {
    "type": "armor",
    "name": "Kapuze",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/hood.svg",
    "slug": "hood"
  },
  {
    "type": "armor",
    "name": "Gesichtsmaske",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/face-mask.svg",
    "slug": "face-mask"
  },
  {
    "type": "armor",
    "name": "Armschienen",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bracers.svg",
    "slug": "bracers"
  },
  {
    "type": "armor",
    "name": "Beinschienen",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/greaves.svg",
    "slug": "greaves"
  },
  {
    "type": "armor",
    "name": "Schulterplatten",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pauldrons.svg",
    "slug": "pauldrons"
  },
  {
    "type": "armor",
    "name": "Buckler",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/buckler.svg",
    "slug": "buckler"
  },
  {
    "type": "armor",
    "name": "Brustharnisch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/cuirass.svg",
    "slug": "cuirass"
  },
  {
    "type": "armor",
    "name": "Kettenhaube",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/chain-coif.svg",
    "slug": "chain-coif"
  },
  {
    "type": "armor",
    "name": "Knieschoner",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/knee-pads.svg",
    "slug": "knee-pads"
  },
  {
    "type": "armor",
    "name": "Schuppenrüstung",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/scale-armor.svg",
    "slug": "scale-armor"
  },
  {
    "type": "tool",
    "name": "Fernglas",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/binoculars.svg",
    "slug": "binoculars"
  },
  {
    "type": "tool",
    "name": "Fernrohr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/telescope.svg",
    "slug": "telescope"
  },
  {
    "type": "tool",
    "name": "Kompass",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/compass.svg",
    "slug": "compass"
  },
  {
    "type": "tool",
    "name": "Lupe",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/magnifying-glass.svg",
    "slug": "magnifying-glass"
  },
  {
    "type": "tool",
    "name": "Angelrute",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/fishing-rod.svg",
    "slug": "fishing-rod"
  },
  {
    "type": "tool",
    "name": "Spitzhacke",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pickaxe.svg",
    "slug": "pickaxe"
  },
  {
    "type": "tool",
    "name": "Schaufel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/shovel.svg",
    "slug": "shovel"
  },
  {
    "type": "tool",
    "name": "Seil",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/rope.svg",
    "slug": "rope"
  },
  {
    "type": "tool",
    "name": "Meißel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/chisel.svg",
    "slug": "chisel"
  },
  {
    "type": "tool",
    "name": "Nadel und Faden",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/needle-thread.svg",
    "slug": "needle-thread"
  },
  {
    "type": "tool",
    "name": "Waage",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/balance-scale.svg",
    "slug": "balance-scale"
  },
  {
    "type": "tool",
    "name": "Rechenbrett",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/abacus.svg",
    "slug": "abacus"
  },
  {
    "type": "tool",
    "name": "Zahnrad",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/gear.svg",
    "slug": "gear"
  },
  {
    "type": "tool",
    "name": "Vorhängeschloss",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/padlock.svg",
    "slug": "padlock"
  },
  {
    "type": "tool",
    "name": "Lineal",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/ruler.svg",
    "slug": "ruler"
  },
  {
    "type": "tool",
    "name": "Feder und Tinte",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/quill-ink.svg",
    "slug": "quill-ink"
  },
  {
    "type": "tool",
    "name": "Blasebalg",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bellows.svg",
    "slug": "bellows"
  },
  {
    "type": "tool",
    "name": "Thermometer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/thermometer.svg",
    "slug": "thermometer"
  },
  {
    "type": "item",
    "name": "Wecker",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/alarm-clock.svg",
    "slug": "alarm-clock"
  },
  {
    "type": "item",
    "name": "Taschenuhr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pocket-watch.svg",
    "slug": "pocket-watch"
  },
  {
    "type": "item",
    "name": "Sanduhr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/hourglass.svg",
    "slug": "hourglass"
  },
  {
    "type": "item",
    "name": "Rucksack",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/backpack.svg",
    "slug": "backpack"
  },
  {
    "type": "item",
    "name": "Umhängetasche",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/satchel.svg",
    "slug": "satchel"
  },
  {
    "type": "item",
    "name": "Schatztruhe",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/treasure-chest.svg",
    "slug": "treasure-chest"
  },
  {
    "type": "item",
    "name": "Holzkiste",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/crate.svg",
    "slug": "crate"
  },
  {
    "type": "item",
    "name": "Fass",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/barrel.svg",
    "slug": "barrel"
  },
  {
    "type": "item",
    "name": "Schachtel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/box.svg",
    "slug": "box"
  },
  {
    "type": "item",
    "name": "Geldbörse",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/wallet.svg",
    "slug": "wallet"
  },
  {
    "type": "item",
    "name": "Halskette",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/necklace.svg",
    "slug": "necklace"
  },
  {
    "type": "item",
    "name": "Amulett",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/amulet.svg",
    "slug": "amulet"
  },
  {
    "type": "item",
    "name": "Krone",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/crown.svg",
    "slug": "crown"
  },
  {
    "type": "item",
    "name": "Spielkarten",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/playing-cards.svg",
    "slug": "playing-cards"
  },
  {
    "type": "item",
    "name": "Würfel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/dice.svg",
    "slug": "dice"
  },
  {
    "type": "item",
    "name": "Laute",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/lute.svg",
    "slug": "lute"
  },
  {
    "type": "item",
    "name": "Glocke",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bell.svg",
    "slug": "bell"
  },
  {
    "type": "item",
    "name": "Handspiegel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/hand-mirror.svg",
    "slug": "hand-mirror"
  },
  {
    "type": "item",
    "name": "Brille",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/spectacles.svg",
    "slug": "spectacles"
  },
  {
    "type": "item",
    "name": "Tagebuch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/journal.svg",
    "slug": "journal"
  },
  {
    "type": "tool",
    "name": "Schmiedehammer",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/3d-hammer.svg",
    "slug": "3d-hammer"
  },
  {
    "type": "consumable",
    "name": "Gegengift",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/antidote.svg",
    "slug": "antidote"
  },
  {
    "type": "consumable",
    "name": "Apfel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/apple.svg",
    "slug": "apple"
  },
  {
    "type": "armor",
    "name": "Weste",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/armor-vest.svg",
    "slug": "armor-vest"
  },
  {
    "type": "item",
    "name": "Buchumschlag",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/book-cover.svg",
    "slug": "book-cover"
  },
  {
    "type": "item",
    "name": "Flasche",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bottle.svg",
    "slug": "bottle"
  },
  {
    "type": "consumable",
    "name": "Brot",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bread.svg",
    "slug": "bread"
  },
  {
    "type": "consumable",
    "name": "Karotte",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/carrot.svg",
    "slug": "carrot"
  },
  {
    "type": "consumable",
    "name": "Käse",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/cheese.svg",
    "slug": "cheese"
  },
  {
    "type": "consumable",
    "name": "Hähnchenkeule",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/chicken-leg.svg",
    "slug": "chicken-leg"
  },
  {
    "type": "item",
    "name": "Münzstapel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/coin-stack.svg",
    "slug": "coin-stack"
  },
  {
    "type": "consumable",
    "name": "Mais",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/corn.svg",
    "slug": "corn"
  },
  {
    "type": "consumable",
    "name": "Getrocknete Kräuter",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/dried-herbs.svg",
    "slug": "dried-herbs"
  },
  {
    "type": "consumable",
    "name": "Fisch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/fish.svg",
    "slug": "fish"
  },
  {
    "type": "consumable",
    "name": "Kolben",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/flask.svg",
    "slug": "flask"
  },
  {
    "type": "item",
    "name": "Flöte",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/flute.svg",
    "slug": "flute"
  },
  {
    "type": "tool",
    "name": "Globus",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/globe.svg",
    "slug": "globe"
  },
  {
    "type": "item",
    "name": "Kelch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/goblet.svg",
    "slug": "goblet"
  },
  {
    "type": "consumable",
    "name": "Trauben",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/grapes.svg",
    "slug": "grapes"
  },
  {
    "type": "weapon",
    "name": "Hellebarde",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/halberd.svg",
    "slug": "halberd"
  },
  {
    "type": "consumable",
    "name": "Kräuter",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/herb.svg",
    "slug": "herb"
  },
  {
    "type": "consumable",
    "name": "Fleischkeule",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/meat-leg.svg",
    "slug": "meat-leg"
  },
  {
    "type": "item",
    "name": "Becher",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/mug.svg",
    "slug": "mug"
  },
  {
    "type": "consumable",
    "name": "Pilz",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/mushroom.svg",
    "slug": "mushroom"
  },
  {
    "type": "consumable",
    "name": "Ölfläschchen",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/oil-flask.svg",
    "slug": "oil-flask"
  },
  {
    "type": "consumable",
    "name": "Birne",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pear.svg",
    "slug": "pear"
  },
  {
    "type": "consumable",
    "name": "Kugelflasche",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/potion-ball.svg",
    "slug": "potion-ball"
  },
  {
    "type": "consumable",
    "name": "Salbentiegel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/salve-jar.svg",
    "slug": "salve-jar"
  },
  {
    "type": "weapon",
    "name": "Breitaxt",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/sharp-axe.svg",
    "slug": "sharp-axe"
  },
  {
    "type": "consumable",
    "name": "Seife",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/soap.svg",
    "slug": "soap"
  },
  {
    "type": "consumable",
    "name": "Eintopf",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/stew-bowl.svg",
    "slug": "stew-bowl"
  },
  {
    "type": "container",
    "name": "Tauschbeutel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/swap-bag.svg",
    "slug": "swap-bag"
  },
  {
    "type": "consumable",
    "name": "Spritze",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/syringe.svg",
    "slug": "syringe"
  },
  {
    "type": "consumable",
    "name": "Reagenzglas",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/test-tube.svg",
    "slug": "test-tube"
  },
  {
    "type": "item",
    "name": "Wanduhr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/wall-clock.svg",
    "slug": "wall-clock"
  },
  {
    "type": "consumable",
    "name": "Feldflasche",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/waterskin.svg",
    "slug": "waterskin"
  },
  {
    "type": "item",
    "name": "Weißes Buch",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/white-book.svg",
    "slug": "white-book"
  },
  {
    "type": "weapon",
    "name": "Katana",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/katana.svg",
    "slug": "katana"
  },
  {
    "type": "weapon",
    "name": "Säbel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/saber.svg",
    "slug": "saber"
  },
  {
    "type": "weapon",
    "name": "Dreizack",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/trident.svg",
    "slug": "trident"
  },
  {
    "type": "weapon",
    "name": "Handaxt",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/hand-axe.svg",
    "slug": "hand-axe"
  },
  {
    "type": "weapon",
    "name": "Steinschlosspistole",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/flintlock-pistol.svg",
    "slug": "flintlock-pistol"
  },
  {
    "type": "weapon",
    "name": "Blasrohr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/blowpipe.svg",
    "slug": "blowpipe"
  },
  {
    "type": "armor",
    "name": "Hörnerhelm",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/helmet-horned.svg",
    "slug": "helmet-horned"
  },
  {
    "type": "armor",
    "name": "Lederhandschuhe",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/leather-gloves.svg",
    "slug": "leather-gloves"
  },
  {
    "type": "armor",
    "name": "Robe",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/robe.svg",
    "slug": "robe"
  },
  {
    "type": "armor",
    "name": "Gambeson",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/quilted-armor.svg",
    "slug": "quilted-armor"
  },
  {
    "type": "tool",
    "name": "Fackel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/torch.svg",
    "slug": "torch"
  },
  {
    "type": "tool",
    "name": "Kerze",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/candle.svg",
    "slug": "candle"
  },
  {
    "type": "tool",
    "name": "Mörser mit Stößel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/mortar-pestle.svg",
    "slug": "mortar-pestle"
  },
  {
    "type": "tool",
    "name": "Werkzeugkasten",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/toolbox.svg",
    "slug": "toolbox"
  },
  {
    "type": "tool",
    "name": "Nähzeug",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/sewing-kit.svg",
    "slug": "sewing-kit"
  },
  {
    "type": "tool",
    "name": "Kochtopf",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/cooking-pot.svg",
    "slug": "cooking-pot"
  },
  {
    "type": "item",
    "name": "Signalhorn",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/horn.svg",
    "slug": "horn"
  },
  {
    "type": "item",
    "name": "Köcher",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/quiver.svg",
    "slug": "quiver"
  },
  {
    "type": "item",
    "name": "Zelt",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/tent.svg",
    "slug": "tent"
  },
  {
    "type": "item",
    "name": "Schlafrolle",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/bedroll.svg",
    "slug": "bedroll"
  },
  {
    "type": "item",
    "name": "Sattel",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/saddle.svg",
    "slug": "saddle"
  },
  {
    "type": "item",
    "name": "Hufeisen",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/horseshoe.svg",
    "slug": "horseshoe"
  },
  {
    "type": "item",
    "name": "Talisman",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/talisman.svg",
    "slug": "talisman"
  },
  {
    "type": "item",
    "name": "Gebetskette",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/prayer-beads.svg",
    "slug": "prayer-beads"
  },
  {
    "type": "item",
    "name": "Feder",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/feather.svg",
    "slug": "feather"
  },
  {
    "type": "item",
    "name": "Tintenfass",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/inkwell.svg",
    "slug": "inkwell"
  },
  {
    "type": "tool",
    "name": "Fernrohr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/spyglass.svg",
    "slug": "spyglass"
  },
  {
    "type": "tool",
    "name": "Sextant",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/sextant.svg",
    "slug": "sextant"
  },
  {
    "type": "item",
    "name": "Spieluhr",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/music-box.svg",
    "slug": "music-box"
  },
  {
    "type": "consumable",
    "name": "Honigglas",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/honey-jar.svg",
    "slug": "honey-jar"
  },
  {
    "type": "ability",
    "name": "Fertigkeiten",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/skills.svg",
    "slug": "skills"
  },
  {
    "type": "ability",
    "name": "Sprint",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/sprint.svg",
    "slug": "sprint"
  },
  {
    "type": "item",
    "name": "Gruppe",
    "path": "systems/how-to-be-a-hero/ui/icons/svg/items/three-friends.svg",
    "slug": "three-friends"
  },
  { "type": "consumable", "name": "Medizinbeutel", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/medical-kit.svg", "slug": "medical-kit" },
  { "type": "consumable", "name": "Tabletten", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/pills.svg", "slug": "pills" },
  { "type": "tool", "name": "Stethoskop", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/stethoscope.svg", "slug": "stethoscope" },
  { "type": "tool", "name": "Skalpell", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/scalpel.svg", "slug": "scalpel" },
  { "type": "tool", "name": "Schraubendreher", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/screwdriver.svg", "slug": "screwdriver" },
  { "type": "tool", "name": "Brecheisen", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/crowbar.svg", "slug": "crowbar" },
  { "type": "item", "name": "Allgemeiner Gegenstand", "path": "systems/how-to-be-a-hero/ui/icons/svg/items/misc-item.svg", "slug": "misc-item" },
];


/**
 * WOFF2 font glyph lookup for every built-in item and magic SVG icon.
 * The original system.icon path remains stored, so existing worlds, item
 * sheets and user-authored documents remain backward compatible.
 */
const CATALOG_FONT_GLYPHS = new Map(
  [...ITEM_ICON_CATALOG, ...MAGIC_ICON_CATALOG].map(icon => {
    const kind = icon.type === "magic" ? "magic" : "item";
    return [icon.path, `${kind}-${icon.slug}`];
  })
);
const CATALOG_FONT_GLYPHS_BY_BASENAME = new Map(
  [...ITEM_ICON_CATALOG, ...MAGIC_ICON_CATALOG].map(icon => {
    const kind = icon.type === "magic" ? "magic" : "item";
    return [icon.path.split("/").pop(), `${kind}-${icon.slug}`];
  })
);

const DEFAULT_TYPE_GLYPHS = Object.freeze({
  weapon: "item-sword",
  armor: "item-shield",
  consumable: "item-potion",
  tool: "item-wrench",
  container: "item-treasure-chest",
  item: "item-pouch",
  ability: "item-dice",
  magic: "magic-fire"
});

const SVG_ONLY_ICON_BASENAMES = new Set([
  "medical-kit.svg", "pills.svg", "stethoscope.svg", "scalpel.svg",
  "screwdriver.svg", "crowbar.svg", "misc-item.svg"
]);

/**
 * Return the exact WOFF2 glyph for an icon catalog SVG. For missing/default
 * Foundry placeholder art, select a meaningful glyph by document type; for
 * user-provided artwork not in the catalogs, return an empty string so the
 * original bitmap remains visible rather than replacing it with a generic icon.
 */
export function getItemFontGlyph(iconPath, itemType = "") {
  const path = typeof iconPath === "string" ? iconPath.split("?")[0] : "";
  const basename = path ? path.split("/").pop().toLowerCase() : "";
  if (SVG_ONLY_ICON_BASENAMES.has(basename)) return "";

  // Foundry/system generic bag art is a placeholder, not a meaningful icon for
  // a weapon or armor. Prefer a type-appropriate WOFF glyph in these cases.
  const genericBagPlaceholders = new Set([
    "item-bag.svg", "pouch.svg", "backpack.svg", "satchel.svg",
    "swap-bag.svg", "wallet.svg", "treasure-chest.svg"
  ]);
  if (genericBagPlaceholders.has(basename) && ["weapon", "armor", "consumable", "tool", "container", "item", "ability", "magic"].includes(itemType)) {
    return DEFAULT_TYPE_GLYPHS[itemType] ?? "";
  }

  if (path) {
    const exact = CATALOG_FONT_GLYPHS.get(path);
    if (exact) return exact;
    const fromCatalog = CATALOG_FONT_GLYPHS_BY_BASENAME.get(basename);
    if (fromCatalog) return fromCatalog;
    if (!["mystery-man.svg", "icons.svg", ""].includes(basename)) return "";
  }
  return DEFAULT_TYPE_GLYPHS[itemType] ?? "";
}


// Inventory-only artwork. The original catalogue paths remain the persistent
// IDs; other parts of the character sheet continue to use their existing font.
const INVENTORY_TYPES = new Set(["item", "container", "weapon", "armor", "tool", "consumable"]);
const INVENTORY_SVG_ROOT = "systems/how-to-be-a-hero/ui/icons/svg/inventory/";
const INVENTORY_PATHS = new Map(ITEM_ICON_CATALOG
  .filter(icon => INVENTORY_TYPES.has(icon.type))
  .map(icon => [icon.path, INVENTORY_SVG_ROOT + icon.path.split("/").pop()]));
const INVENTORY_DISPLAY_PATHS = new Set([...INVENTORY_PATHS.values(), INVENTORY_SVG_ROOT + "suitcase.svg"]);
const INVENTORY_DEFAULTS = {
  item: "pouch.svg", container: "suitcase.svg", weapon: "sword.svg",
  armor: "shield.svg", tool: "wrench.svg", consumable: "potion.svg"
};

/** Resolve a white inventory symbol without changing stored document data.
 * Explicit custom artwork is returned untouched; magic and abilities keep
 * their original display. */
export function getInventoryIcon(path, type) {
  if (!INVENTORY_TYPES.has(type)) return null;
  const raw = typeof path === "string" ? path : "";
  const clean = raw.split("?")[0].replace(/^\//, "");
  const builtIn = type === "container" && clean === "systems/how-to-be-a-hero/ui/icons/svg/items/treasure-chest.svg"
    ? INVENTORY_SVG_ROOT + "suitcase.svg"
    : INVENTORY_PATHS.get(clean);
  if (builtIn) return { src: builtIn, builtIn: true };
  if (INVENTORY_DISPLAY_PATHS.has(clean)) return { src: clean, builtIn: true };
  if (!clean || ["icons/svg/item-bag.svg", "icons/svg/mystery-man.svg", "icons.svg"].includes(clean)) {
    return { src: INVENTORY_SVG_ROOT + INVENTORY_DEFAULTS[type], builtIn: true };
  }
  return { src: raw, builtIn: false };
}


/**
 * Presentation-only umbrella groups for the item icon pickers.
 * This is separate from the Foundry document type; selecting an icon group
 * never changes an Item's data schema or game mechanics.
 */
const HIDDEN_FROM_ITEM_PICKER = new Set([
  "apple", "bread", "carrot", "cheese", "chicken-leg", "corn", "fish",
  "grapes", "meat-leg", "mushroom", "pear", "stew-bowl", "honey-jar"
]);

const ICON_GROUP_DEFINITIONS = [
  {
    id: "medicine", type: "consumable", labelKey: "HTBAH.IconGroup.Medicine",
    slugs: ["medical-kit", "pills", "syringe", "bandage", "medicine-jar", "antidote",
      "potion", "vial", "salve-jar"]
  },
  {
    id: "alchemy", type: "consumable", labelKey: "HTBAH.IconGroup.Alchemy",
    slugs: ["test-tube", "potion-ball", "poison", "flask", "herb", "dried-herbs"]
  },
  {
    id: "food", type: "consumable", labelKey: "HTBAH.IconGroup.Food",
    slugs: ["food"]
  },
  {
    id: "workshop-tools", type: "tool", labelKey: "HTBAH.IconGroup.WorkshopTools",
    slugs: ["hammer-tool", "3d-hammer", "wrench", "screwdriver", "pliers", "saw",
      "scissors", "lockpick", "tongs", "chisel", "crowbar",
      "needle-thread", "sewing-kit", "gear", "padlock", "toolbox", "quill-ink"]
  },
  {
    id: "medical-tools", type: "tool", labelKey: "HTBAH.IconGroup.MedicalTools",
    slugs: ["stethoscope", "thermometer", "scalpel", "mortar-pestle"]
  },
  {
    id: "measuring-tools", type: "tool", labelKey: "HTBAH.IconGroup.MeasuringTools",
    slugs: ["binoculars", "telescope", "spyglass", "compass", "magnifying-glass",
      "balance-scale", "abacus", "ruler", "sextant", "globe"]
  },
  {
    id: "field-tools", type: "tool", labelKey: "HTBAH.IconGroup.FieldTools",
    slugs: ["fishing-rod", "pickaxe", "shovel", "rope", "bellows", "lantern",
      "torch", "candle", "cooking-pot"]
  },
  {
    id: "documents", type: "item", labelKey: "HTBAH.IconGroup.Documents",
    slugs: ["scroll", "letter", "book", "book-cover", "white-book", "journal",
      "map", "inkwell"]
  },
  {
    id: "valuables", type: "item", labelKey: "HTBAH.IconGroup.Valuables",
    slugs: ["coin", "coin-stack", "gem", "ring", "necklace", "amulet",
      "crown", "talisman", "prayer-beads"]
  },
  {
    id: "storage", type: "item", labelKey: "HTBAH.IconGroup.Storage",
    slugs: ["pouch", "backpack", "satchel", "wallet", "treasure-chest",
      "crate", "barrel", "box", "swap-bag"]
  },
  {
    id: "general-items", type: "item", labelKey: "HTBAH.IconGroup.GeneralItems",
    slugs: ["misc-item", "alarm-clock", "pocket-watch", "wall-clock", "hourglass",
      "flute", "lute", "music-box", "playing-cards", "dice", "goblet", "mug",
      "bell", "horn", "hand-mirror", "spectacles", "three-friends", "key",
      "bottle", "quiver", "tent", "bedroll", "saddle", "horseshoe", "feather"]
  },
  {
    id: "containers", type: "container", labelKey: "HTBAH.IconGroup.Containers",
    slugs: ["container", "swap-bag"]
  },
  { id: "weapons", type: "weapon", labelKey: "HTBAH.IconGroup.Weapons", slugs: [] },
  { id: "armor", type: "armor", labelKey: "HTBAH.IconGroup.Armor", slugs: [] },
  { id: "abilities", type: "ability", labelKey: "HTBAH.IconGroup.Abilities", slugs: [] }
];

/**
 * Return categorized, picker-visible icons. With no itemType, return all groups
 * for the create-item dialog. Future uncategorized entries are placed in a
 * fallback group rather than disappearing from the menu.
 */
export function getItemIconGroups(itemType = null) {
  const available = ITEM_ICON_CATALOG.filter(icon =>
    !HIDDEN_FROM_ITEM_PICKER.has(icon.slug) && (!itemType || icon.type === itemType)
  );
  const used = new Set();
  const groups = [];

  for (const definition of ICON_GROUP_DEFINITIONS) {
    if (itemType && definition.type !== itemType) continue;
    const icons = available.filter(icon =>
      icon.type === definition.type &&
      (!definition.slugs.length || definition.slugs.includes(icon.slug)) &&
      !used.has(icon.slug)
    );
    if (!icons.length) continue;
    for (const icon of icons) used.add(icon.slug);
    groups.push({ id: definition.id, type: definition.type, labelKey: definition.labelKey, icons });
  }

  const fallbackLabels = {
    weapon: "HTBAH.IconGroup.Weapons",
    armor: "HTBAH.IconGroup.Armor",
    consumable: "HTBAH.IconGroup.OtherConsumables",
    tool: "HTBAH.IconGroup.OtherTools",
    item: "HTBAH.IconGroup.GeneralItems",
    container: "HTBAH.IconGroup.Containers",
    ability: "HTBAH.IconGroup.Abilities"
  };
  const types = itemType ? [itemType] : ["weapon", "armor", "consumable", "tool", "item", "container", "ability"];
  for (const type of types) {
    const icons = available.filter(icon => icon.type === type && !used.has(icon.slug));
    if (!icons.length) continue;
    groups.push({
      id: `other-${type}`, type,
      labelKey: fallbackLabels[type] || "HTBAH.IconGroup.GeneralItems",
      icons
    });
    for (const icon of icons) used.add(icon.slug);
  }

  return groups;
}
