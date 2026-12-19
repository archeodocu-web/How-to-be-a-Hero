## v1.1.51
- Appearance and biography fill the remaining height of the biography tab side by side.
- When the character window is narrow, the fields stack and share the available height; very short windows scroll within the tab. Long text scrolls within each field.

## v1.1.50
- Added 177 distinct, white, high-contrast vector assets for the physical inventory catalog, including stored legacy selections.
- Display the new symbols in the inventory, container contents, item creation gallery and item symbol picker; preserve existing icon paths and custom artwork.
- Keep magic, skill, combat, and other interface icons on their original rendering path.

## v1.1.48
- Split weapon activation from armor equipping: a sword control selects the active weapon and shows it in the header; the shield control continues to update armor equipment values.
- Keep equip controls visible to Actor owners in both play and edit modes, alongside the edit/delete controls in edit mode.
- Hardened inventory-to-header drag-and-drop by using one row-level drag source and retaining an internal Item payload fallback when Foundry or a module rewrites the serialized transfer data.
- Improved the visibility and spacing of the Handeln, Wissen and Soziales heading icons and enlarged the skill-roll D20 markers slightly.
- Left the Parade slot, its Handeln/Wissen/Soziales selection, and all parry roll handling unchanged.

## v1.1.47
- Reorganized item-icon selection into localized umbrella groups, separate from Foundry Item types.
- Added seven local SVG icons: medical kit, pills, stethoscope, scalpel, screwdriver, crowbar, and a general-purpose item.
- Grouped medical supplies separately from food; food now uses one general food icon instead of many individual food icons in the picker.
- Added more detailed tool groups for workshop, medical, measuring/research, and field tools.
- Applied the category icon containment correction to the Wissen/Handeln/Soziales headings.
- Kept legacy food icon entries available to existing documents while hiding them from new picker selections.

## v1.1.46\n- Fixed Wissen/Handeln/Soziales heading icons so they stay inside the category header.\n- Expanded the item icon picker to expose the full non-magic icon catalog for all ordinary item types.\n\n## 1.1.41
- Uses the exact user-provided numbered D20 images for Initiative, selected header skill and skill-roll buttons; no simplified die approximation remains in active roll markup.
- Enlarges the Initiative D20 separately from the compact skill-row dice and prevents clipped header/skill icons.
- Reworks the biography layout so long appearance/biography text scrolls inside its own bounded panel without overflowing adjacent content.
- Gives the move-item dialog a wider layout, more internal padding and larger control spacing.
- Retains WOFF2 for all non-dice interface and item icons; sword, dagger, rapier, saber, firearms and other key item glyphs use distinctive rebuilt silhouettes.

## 1.1.40
- Refined distinct weapon, armor, consumable and equipment glyph artwork in SVG and WOFF2.
- Replaced tiny/clipped roll markers with the reference-style D20 SVG for skill rolls and initiative.
- Increased the initiative die presentation while keeping small skill-roll dice compact.
- Bounded biography and appearance text fields so long text scrolls inside the field.
- Increased the move-item dialog dimensions and spacing for more comfortable reading.

## 1.1.39
- Keeps the repaired WOFF2 font for all interface, item and magic icons; dice/initiative roll actions continue using the dedicated SVG die.
- Makes active-effect and condition controls resolve through the AppV2 custom element exactly once, avoiding duplicate outer action routing.
- Resolves active effects attached to inventory items as well as actor-level effects when ending an effect.
- Strengthens the Move Item dialog text, destination selector, options and button contrast for both Foundry native-dialog and ApplicationV2 wrapper layouts.

## 1.1.38
- Repairs the WOFF2 icon font by clearing invalid reserved TrueType glyph-flag bits and rebuilding the WOFF2 file; the repaired font is browser-loadable.
- Keeps the dedicated SVG dice symbol for skill rolls and initiative; all other interface, item and magic catalog icons remain WOFF2 glyphs.
- Adds theme-independent high-contrast styling to the Move Item dialog, including its description, destination selector, options and buttons.
- Fixes AppV2 effect ownership resolution, preventing undefined actor/effects lookups in the Effects tab context menu.
- Adds a direct one-click “Wirkung beenden” action for active effects without entering edit mode; round-based magic durations continue to expire through Foundry's combat duration handling.

## 1.1.37
- Unified character-tab panel styling across skills, inventory, effects, magic, and biography.
- Removed the duplicate vertical offset above the tab content and tightened the sheet layout.
- Made inventory categories responsive; empty drop targets collapse into compact full-width rows.
- Restyled the magic tab to use the shared panel headers and added an explicit create-magic-ability action.
- Restored the standalone dice SVG for skill rolls and initiative.

## 1.1.36
- Routes legacy actor gear and feature list icons through the bundled WOFF2 glyphs, retaining image fallback only for custom artwork.
- Places the Poe banner on a controlled background layer behind the header and sheet body, with explicit stacking and more visible artwork through the content overlay.
- Applies consistent item glyph sizing and theme-aware foreground colours to legacy lists.
- Keeps stored item icon paths, actor data, original tabs and game mechanics unchanged.

## 1.1.35
- Fixed type-aware WOFF2 fallbacks so generic pouch/bag artwork cannot appear in weapon/armor header slots.
- Added the three previously unregistered item SVGs (skills, sprint, three-friends) to the WOFF2 icon map.
- Preserved WOFF2 glyphs in the favourites context.
- Strengthened theme-aware header text contrast and forced chat message text to black on a light chat surface.
- Kept Handeln/Wissen/Soziales in a fixed three-column layout with horizontal scrolling at narrow widths.
- Added a dedicated consumables header style while retaining inventory categories and drag/drop/search controls.

## 1.1.34
- Converts all 171 built-in item SVGs and 10 magic SVGs into individual glyphs in the bundled WOFF2 font, while retaining SVG paths in stored item data for backward compatibility.
- Uses the WOFF2 glyphs in character inventory, container inventory, magic cards, header slots, favorites, item-creation and item-editing icon pickers.
- Fixes weapon header icon fallback so uncustomized weapon items show a weapon glyph rather than Foundry's generic bag placeholder.
- Fixes compact combat text contrast, makes chat text black on a light message surface across Foundry themes, and keeps skill columns aligned while resizing.
- Presents inventory categories, including consumables, as separate aligned panels without changing search, sorting or drop actions.

# How to be a Hero — Changelog

## 1.1.32
- Preserves the original sheet structure and all original tabs, including Magic.
- Restores compact vertical side tabs; no large horizontal main navigation.
- Applies a restrained spacing reduction to the original layout.
- Uses the generated WOFF2 icon family for the five existing primary side-tab icons.
- Updates the existing character banner asset in place.
- No actor data schema, game rules, or existing feature handlers intentionally changed.


## 1.1.33
- Applies a restrained Edgar Allan Poe / Victorian colour treatment to the original character sheet.
- Replaces the bright tree banner with a moody, misty Victorian city panorama and a low-contrast continuation behind the sheet body.
- Separates the Handeln, Wissen and Soziales headers more clearly from their underlying ability lists without changing the three-column structure.
- Uses the WOFF2 interface font for the five compact vertical tabs and the three skill-set headings.
- Preserves the original vertical side-tab navigation and existing actor data, rules, item types and feature handlers.


## 1.1.43
- Rebuilt from the 1.1.41 baseline; does not include the 1.1.42 roll changes.
- Standard Failure ability checks alone can offer a right-click Eureka reroll. Critical Failure, Critical Success, and Success are never eligible.
- Added distinct chat outcome colors and leading exclamation marks for critical outcomes.
- Reserved fixed space for Eureka counters and the category D20 icons so resizing cannot squeeze them over their labels.

## 1.1.44
- Restore reliable drag-and-drop of weapon Items into the header weapon slot, including importing external/compendium weapons into the actor before assigning them.
- Display the selected ability name as compact text in the ability header slot, with font size adjusted to the name length.
- Allow Handeln/Wissen/Soziales category headings to be dragged into the Parade slot; the selected category is displayed with its current modifier and rolls through the parry roll dialog.
- Keep existing ability-item parry selection compatible and make the slot choices mutually exclusive.


## 1.1.45
- Fixed Handeln/Wissen/Soziales category drag sources and Parade drop target using capture-phase handlers and a drag-state fallback when Foundry wrappers strip custom MIME data.
- Added bounded multi-line header labels with adaptive font sizing for long ability and weapon names. Labels wrap within their slot and are clipped to a three-line maximum without crossing borders.
