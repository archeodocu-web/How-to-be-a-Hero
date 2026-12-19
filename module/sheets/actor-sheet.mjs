import { HowToBeAHeroActor } from '../documents/actor.mjs';
import { HowToBeAHeroDragDropHandler } from '../helpers/drag-drop-handler.mjs';
import { initializeCustomElements } from '../components/_module.mjs';
import { quickItems, bindItemPicker, bindSkillSearch } from "../helpers/sheet-tools.mjs";
import { ITEM_ICON_CATALOG, getItemFontGlyph, getItemIconGroups, getInventoryIcon } from '../helpers/item-icons.mjs';

const { HandlebarsApplicationMixin } = foundry.applications.api;

/**
 * A specialized subclass for handling external tabs in AppV2
 */
class TabsHtbah {
  constructor(options = {}) {
    this.navSelector = options.navSelector || ".tabs";
    this.contentSelector = options.contentSelector || ".tab-body";
    this.initial = options.initial || "details";
    this.active = this.initial;
    this.callback = options.callback;
  }

  bind(html) {
    if (!html || !(html instanceof HTMLElement)) {
      console.warn("HowToBeAHero | TabsHtbah.bind called with invalid element:", html);
      return;
    }

    this._nav = html.querySelector(this.navSelector);
    this._content = html.querySelector(this.contentSelector);
    
    if (this._nav) {
      this._nav.addEventListener("click", this._onClickNav.bind(this));
    } else {
      console.warn("HowToBeAHero | Navigation element not found:", this.navSelector);
    }
    
    this.activate(this.active);
  }

  _onClickNav(event) {
    const target = event.target.closest("[data-tab]");
    if (!target) return;
    
    event.preventDefault();
    this.activate(target.dataset.tab, { triggerCallback: true });
  }

  activate(tabName, { triggerCallback = false } = {}) {
    if (!this._nav) return false;
    
    // Update navigation
    this._nav.querySelectorAll("[data-tab]").forEach(t => {
      t.classList.toggle("active", t.dataset.tab === tabName);
    });
    
    // Update content
    if (this._content) {
      this._content.querySelectorAll(".tab[data-tab]").forEach(t => {
        t.classList.toggle("active", t.dataset.tab === tabName);
      });
    }
    
    // Update form classes
    const form = this._nav.closest("form");
    if (form) {
      form.className = form.className.replace(/tab-\w+/g, "");
      form.classList.add(`tab-${tabName}`);
    }
    
    this.active = tabName;
    
    if (triggerCallback && this.callback) {
      this.callback(null, this, tabName);
    }
    
    return true;
  }
}

/**
 * Item creation dialog with type and local SVG icon selection.
 */


class NameInputDialog extends foundry.applications.api.HandlebarsApplicationMixin(foundry.applications.api.ApplicationV2) {
  constructor({ defaultName = "", onSubmit, initialType = "", itemPicker = true } = {}) {
    super();
    this.defaultName = defaultName;
    this.onSubmit = onSubmit;
    this.itemPicker = itemPicker;
    this.selectedType = initialType;
    this.selectedIcon = ITEM_ICON_CATALOG.find(icon => icon.type === initialType)?.path ?? "";
  }

  static DEFAULT_OPTIONS = {
    id: "create-item-dialog", tag: "dialog",
    window: { title: "Neues Item erstellen", minimizable: false, resizable: true },
    position: { width: 560, height: "auto" },
    classes: ["dialog", "how-to-be-a-hero", "htbah-item-create-dialog"],
    actions: { cancel: this.prototype._onCancel, submit: this.prototype._onSubmit }
  };

  static PARTS = { form: { template: "systems/how-to-be-a-hero/templates/dialogs/create-item.hbs" } };

  async _prepareContext() {
    return {
      defaultName: this.defaultName,
      showItemPicker: this.itemPicker,
      presets: quickItems(game.i18n.lang).map(icon => ({ ...icon, fontGlyph: getItemFontGlyph(icon.path, icon.type), inventoryIcon: getInventoryIcon(icon.path, icon.type) })),
      iconGroups: getItemIconGroups().map(group => ({
        ...group,
        label: game.i18n.localize(group.labelKey),
        icons: group.icons.map(icon => ({
          ...icon,
          fontGlyph: getItemFontGlyph(icon.path, icon.type),
          inventoryIcon: getInventoryIcon(icon.path, icon.type)
        }))
      })),
      categories: [
        { type: "weapon", label: game.i18n.localize("HTBAH.CreateCategoryWeapon") },
        { type: "consumable", label: game.i18n.localize("HTBAH.CreateCategoryConsumable") },
        { type: "armor", label: game.i18n.localize("HTBAH.CreateCategoryArmor") },
        { type: "tool", label: game.i18n.localize("HTBAH.CreateCategoryTool") },
        { type: "item", label: game.i18n.localize("HTBAH.CreateCategoryItem") },
        { type: "container", label: game.i18n.localize("HTBAH.CreateCategoryContainer") }
      ],
      selectedType: this.selectedType, selectedIcon: this.selectedIcon
    };
  }

  _onRender(context, options) {
    if (this.element && !this.element.open) this.element.showModal();
    const nameInput = this.element.querySelector('input[name="name"]');
    if (nameInput) { nameInput.focus(); nameInput.select(); }

    const form = this.element.querySelector("form.htbah-create-item");
    form.addEventListener("submit", event => this._onSubmit(event));
    if (this.itemPicker) bindItemPicker(form, this, game.i18n.lang);
  }

  _onCancel() { this.close(); }
  _onSubmit(event) { event.preventDefault(); this._submit(); }

  _submit() {
    const name = this.element.querySelector('input[name="name"]')?.value?.trim();
    if (!name) { ui.notifications.warn(game.i18n.localize("HTBAH.WarnNameRequired")); return; }
    if (this.itemPicker && (!this.selectedType || !this.selectedIcon)) { ui.notifications.warn("Bitte wähle eine Kategorie und ein Icon aus."); return; }
    this.close();
    this.onSubmit?.(this.itemPicker ? { name, type: this.selectedType, icon: this.selectedIcon } : name);
  }
}

/**
 * How To Be A Hero Actor Sheet - AppV2 Implementation
 * @extends {foundry.applications.sheets.ActorSheetV2}
 */
export class HowToBeAHeroActorSheet extends HandlebarsApplicationMixin(foundry.applications.sheets.ActorSheetV2) {
  constructor(options = {}) {
    const key = `character${options.document?.limited ? ":limited" : ""}`;
    const prefs = game.user.getFlag("how-to-be-a-hero", `sheetPrefs.${key}`) ?? {};
    
    if (prefs.width) options.position = { ...options.position, width: prefs.width };
    if (prefs.height) options.position = { ...options.position, height: prefs.height };
    
    super(options);
    this.dragDropHandler = new HowToBeAHeroDragDropHandler(this);
    this._activeTab = "details";
    this._mode = this.constructor.MODES.PLAY;
    this._compactMode = prefs.compactMode ?? false;
  }

  static DEFAULT_OPTIONS = {
    classes: ["how-to-be-a-hero", "sheet", "actor", "character"],
    position: {
      width: 1200,
      height: 700
    },
    window: {
      resizable: true
    },
    actions: {
      toggleMode: this.prototype._onChangeSheetMode,
      createDocument: this.prototype._onCreateDocument,
      toggleContainer: this.prototype._onToggleContainer,
      rollSkillSet: this.prototype._onRollSkillSet,
      itemAction: this.prototype._onItemAction,
      useMagic: this.prototype._onUseMagic,
      effectAction: this.prototype._onEffectAction,
      removeFavorite: this.prototype._onRemoveFavorite,
      showPortrait: this.prototype._onShowPortrait,
      toggleCondition: this.prototype._onToggleCondition,
      adjustQuantity: this.prototype._onAdjustQuantity,
      useFavorite: this.prototype._onUseFavorite,
      removeSkill: this.prototype._onRemoveHeaderItem,
      removeWeapon: this.prototype._onRemoveHeaderItem,
      removeParry: this.prototype._onRemoveHeaderItem,
      rollInitiative: this.prototype._onRollInitiative,
      rollHeaderAbility: this.prototype._onRollHeaderAbility,
      rollHeaderWeapon: this.prototype._onRollHeaderWeapon,
      rollHeaderParry: this.prototype._onRollHeaderParry,
      rollHeaderParrySkillSet: this.prototype._onRollHeaderParrySkillSet,
      toggleEditHP: this.prototype._onToggleEditHP,
      toggleEditMana: this.prototype._onToggleEditMana,
      toggleCompactMode: this.prototype._onToggleCompactMode
    }
  };

  // Updated to use the main template
  static PARTS = {
    form: {
      template: "systems/how-to-be-a-hero/templates/actor/actor-character-sheet.hbs",
      scrollable: [".main-content"]
    }
  };

  static MODES = { PLAY: 1, EDIT: 2 };
  
  static TABS = [
    { tab: "details", label: "HTBAH.Details", fontGlyph: "person" },
    { tab: "inventory", label: "HTBAH.Inventory", fontGlyph: "backpack" },
    { tab: "effects", label: "HTBAH.Effects", fontGlyph: "bolt" },
    { tab: "magic", label: "HTBAH.Magic.Title", fontGlyph: "wand" },
    { tab: "biography", label: "HTBAH.Biography", fontGlyph: "feather" }
  ];

  get title() {
    return this.document.name;
  }

  tabGroups = {
    primary: "details"
  };

  /**
   * Prepare context data for rendering
   */
  async _prepareContext(options) {
    
    const context = await super._prepareContext(options);
    
    const isEditable = this.isEditable && (this._mode === this.constructor.MODES.EDIT);
    
    Object.assign(context, {
      editable: isEditable,
      owner: this.document.isOwner,
      limited: this.document.limited,
      actor: this.document,
      system: this.document.system,
      flags: this.document.flags,
      config: CONFIG.HTBAH,
      armorData: this.document.armorData,
      fields: this.document.schema.fields,
      systemFields: this.document.system.schema.fields,
      cssClass: this._getContextCssClass(this.isEditable),
      rollableClass: this.isEditable ? 'rollable' : '',
      rollData: this.document.getRollData(),
      tabs: this.constructor.TABS,
      activeTab: this._activeTab,
      showManaBar: game.settings.get("how-to-be-a-hero", "showManaBar"),
      showEureka: game.settings.get("how-to-be-a-hero", "showEureka"),
      compactMode: this._compactMode
    });

    // Prepare specialized data
    await Promise.all([
      this._preparePortraitData(context),
      this._prepareHealthData(context),
      this._prepareManaData(context),
      this._prepareHeaderItems().then(items => context.headerItems = items),
      this._prepareItems(context),
      this._prepareEffects(context)
    ]);

    if (this.document.type === "character") {
      context.favorites = await this._prepareFavorites();
      context.favorites.sort((a, b) => a.sort - b.sort);
    }

    context.skillSets = this.document.skillSetData || {};
    const active = [...(context.effects?.temporary?.effects ?? []), ...(context.effects?.passive?.effects ?? [])]
      .filter(effect => !effect.isSuppressed);
    context.activeCount = active.length;
    context.activeNames = active.map(effect => effect.name).join(" · ");
    return context;
  }


  _onRender(context, options) {
    try {
      super._onRender(context, options);
      
      // Verify this.element exists and is an HTMLElement
      if (!this.element || !(this.element instanceof HTMLElement)) {
        console.error("HowToBeAHero | this.element is not a valid HTMLElement:", this.element);
        return;
      }
      
      // Initialize custom elements first - moved to this class
      this._initializeCustomElements();
      
      // Setup tab handling using simple click events
      this._setupTabHandling();
      bindSkillSearch(this.element, this);
      this.element.querySelector("[data-show-effects]")?.addEventListener("click", async () => {
        if (this._compactMode) {
          this._activeTab = "effects";
          await this._onToggleCompactMode(null, this.element.querySelector(".htbah-view-switch"));
        } else this._activateTab("effects");
      });

      // Item updates rerender the actor sheet. Keep the currently opened
      // Koffer visible so players can move several items without reopening it.
      if (this._openContainerId) {
        const openPanel = [...this.element.querySelectorAll(".container-inventory-panel")]
          .find(panel => panel.dataset.containerPanel === this._openContainerId);
        if (openPanel) {
          openPanel.hidden = false;
          this.element.querySelectorAll('[data-action="toggleContainer"]').forEach(button => {
            button.setAttribute("aria-expanded", String(button.dataset.containerId === this._openContainerId));
          });
        } else {
          this._openContainerId = null;
        }
      }
      
      // Apply tooltips
      this._initializeTooltips();
      
      // Setup drag and drop if editable
      if (this.isEditable) {
        this._initializeDragDrop();
      }

      // Setup edit mode toggle in header
      this._setupModeToggle();

      // Apply compact mode class if enabled
      this.element.classList.toggle("compact", this._compactMode);

      // Setup form input handling for ApplicationV2
      this._setupFormHandling();
      
    } catch (error) {
      console.error("HowToBeAHero | Error in _onRender:", error);
    }
  }

  /**
   * Initialize custom elements - moved from TabsHtbah to this class
   */
  _initializeCustomElements() {
    
    try {
      // Initialize custom elements from the module
      const elementStatus = initializeCustomElements();
      
      // Wait a tick and then initialize htbah-icon elements specifically
      setTimeout(() => {
        // Force upgrade of any htbah-icon elements that might not be initialized
        this.element.querySelectorAll('htbah-icon').forEach(element => {
          if (element.constructor === HTMLElement || element.constructor === HTMLUnknownElement) {
            customElements.upgrade(element);
          }
        });
        
        this._initializeHtbahIcons();
      }, 0);

      // Check for missing icon fonts and provide fallbacks
      this._ensureIconFonts();
      
      // Set up custom element contexts for AppV2
      this._setupCustomElementContexts();
      
    } catch (error) {
      // Provide fallbacks
      this._initializeFallbacks();
    }
  }

  /**
   * Set up contexts for custom elements that expect certain properties
   */
  _setupCustomElementContexts() {
    
    // Set the _sheet property on the main form element so custom elements can find it
    if (this.element) {
      this.element._sheet = this;
    }
    
    // Find and set up item-list-controls elements
    this.element.querySelectorAll('item-list-controls').forEach(element => {
      // Provide the form context that the element expects
      Object.defineProperty(element, 'form', {
        get: () => this.element.querySelector('form'),
        configurable: true
      });
      
      // Provide sheet context
      Object.defineProperty(element, 'sheet', {
        get: () => this,
        configurable: true
      });
    });

    // Find and set up inventory elements
    this.element.querySelectorAll('htbah-inventory').forEach(element => {
      
      // Provide any expected properties
      if (!element._filters) {
        element._filters = {};
      }
      
      // Provide sheet context
      Object.defineProperty(element, 'sheet', {
        get: () => this,
        configurable: true
      });
      
      // Also set _sheet property directly
      element._sheet = this;
    });

    // Find and set up effects elements
    this.element.querySelectorAll('htbah-effects').forEach(element => {
      // Provide sheet context
      Object.defineProperty(element, 'sheet', {
        get: () => this,
        configurable: true
      });
    });
  }

  /**
   * Initialize htbah-icon elements specifically
   */
  _initializeHtbahIcons() {
    const iconElements = this.element.querySelectorAll('htbah-icon');
    
    iconElements.forEach((iconElement, index) => {
      const src = iconElement.getAttribute('src');
      if (!src) return;

      try {
        // Wait for the custom element to initialize, then check if it worked
        setTimeout(() => {
          const hasVisibleContent = iconElement.shadowRoot && 
                                   iconElement.shadowRoot.children.length > 0;
          const hasFallbackContent = iconElement.querySelector('img, svg, i');
          
          if (!hasVisibleContent && !hasFallbackContent) {
            this._createIconFallback(iconElement, src, index);
          }
        }, 100);
        
        // Also create immediate fallback if element looks uninitialized
        if (iconElement.constructor === HTMLElement || iconElement.constructor === HTMLUnknownElement) {
          this._createIconFallback(iconElement, src, index);
        }
        
      } catch (error) {
        this._createIconFallback(iconElement, src, index);
      }
    });
  }
  
  /**
   * Create fallback content for failed htbah-icon elements
   */
  _createIconFallback(iconElement, src, index) {
    // Clear any existing content
    iconElement.innerHTML = '';
    
    // Try IMG fallback first
    const img = document.createElement('img');
    img.src = src;
    img.alt = iconElement.getAttribute('alt') || `Icon ${index}`;
    img.style.cssText = 'width: 100%; height: 100%; object-fit: contain; display: block;';
    
    // Handle image load failure
    img.onerror = () => {
      iconElement.innerHTML = '<i class="fas fa-cube" style="font-size: 1em; color: currentColor;"></i>';
    };
    
    iconElement.appendChild(img);
    
    // Set container styles
    iconElement.style.cssText = 'display: inline-block; width: 1em; height: 1em; vertical-align: middle;';
    iconElement.classList.add('fallback-icon');
  }

  /**
   * Ensure icon fonts are loaded and provide fallbacks
   */
  _ensureIconFonts() {
    // Check if FontAwesome is loaded
    const testElement = document.createElement('i');
    testElement.className = 'fas fa-test';
    testElement.style.position = 'absolute';
    testElement.style.left = '-9999px';
    document.body.appendChild(testElement);
    
    // Check computed styles to see if font loaded
    const computed = window.getComputedStyle(testElement);
    const fontFamily = computed.fontFamily;
    
    document.body.removeChild(testElement);
    
    if (!fontFamily || !fontFamily.includes('Font Awesome')) {
      console.warn("HowToBeAHero | FontAwesome not detected, icons may not display properly");
      
      // Add fallback styles for critical icons
      this._addIconFallbacks();
    }
  }

  /**
   * Add fallback styles for icons when font icons fail
   */
  _addIconFallbacks() {
    const style = document.createElement('style');
    style.textContent = `
      .how-to-be-a-hero .fas.fa-cog::before,
      .how-to-be-a-hero .fas.fa-bolt::before,
      .how-to-be-a-hero .fas.fa-feather::before,
      .how-to-be-a-hero .fas.fa-dice-d20::before {
        content: "⚙" !important;
        font-family: system-ui, -apple-system, sans-serif !important;
      }
      .how-to-be-a-hero .fas.fa-bolt::before {
        content: "⚡" !important;
      }
      .how-to-be-a-hero .fas.fa-feather::before {
        content: "✒" !important;
      }
      .how-to-be-a-hero .fas.fa-dice-d20 {
        display: inline-block !important;
        width: 1.15em !important;
        height: 1.15em !important;
        color: var(--htbah-color-gold, #c5a873) !important;
      }
      .how-to-be-a-hero .fas.fa-dice-d20::before {
        content: "" !important;
        display: block !important;
        width: 100%;
        height: 100%;
        background-color: currentColor;
        background: url("systems/how-to-be-a-hero/ui/icons/dice/d20-face-20.png") center / contain no-repeat;
        -webkit-mask: none;
        mask: none;
      }
      .how-to-be-a-hero .fas.fa-dice-d20.htbah-dice-critical-failure { color: #c65a5a !important; }
      .how-to-be-a-hero htbah-icon:not(:empty) {
        display: inline-block;
        width: 1em;
        height: 1em;
      }
      .how-to-be-a-hero htbah-icon img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Initialize basic fallbacks when custom elements fail entirely
   */
  _initializeFallbacks() {
    
    // Replace failed htbah-icon elements with img tags
    this.element.querySelectorAll('htbah-icon').forEach(element => {
      const src = element.getAttribute('src');
      if (src && !element.querySelector('img')) {
        const img = document.createElement('img');
        img.src = src;
        img.style.width = '1em';
        img.style.height = '1em';
        element.appendChild(img);
      }
    });
    
    // Replace failed slide-toggle elements with checkboxes
    this.element.querySelectorAll('slide-toggle').forEach(element => {
      if (element.constructor === HTMLUnknownElement) {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = element.hasAttribute('checked');
        checkbox.className = element.className;
        element.parentNode.replaceChild(checkbox, element);
      }
    });
  }

  /**
   * Setup tab handling using simple click events
   */
  _setupTabHandling() {
    // Find all tab navigation elements
    const tabNavigation = this.element.querySelectorAll('[data-tab]');
    
    tabNavigation.forEach(tabElement => {
      tabElement.addEventListener('click', (event) => {
        event.preventDefault();
        const tabName = event.currentTarget.dataset.tab;
        if (tabName) {
          this._activateTab(tabName);
        }
      });
    });

    // Activate the initial tab
    this._activateTab(this._activeTab);
  }

  /**
   * Activate a specific tab
   */
  _activateTab(tabName) {
    this._activeTab = tabName;
    
    // Update navigation active states
    this.element.querySelectorAll('[data-tab]').forEach(nav => {
      nav.classList.toggle('active', nav.dataset.tab === tabName);
    });
    
    // Update tab content visibility
    const tabBody = this.element.querySelector('.tab-body');
    if (tabBody) {
      tabBody.querySelectorAll('.tab[data-tab]').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
      });
    }
    
    // Update form class for styling
    this.element.className = this.element.className.replace(/tab-\w+/g, "");
    this.element.classList.add(`tab-${tabName}`);
    
    // Update create child button
    const createChild = this.element.querySelector(".create-child");
    if (createChild) {
      const createMagic = tabName === "magic";
      createChild.dataset.type = createMagic ? "magic" : "item";
      createChild.hidden = !["inventory", "magic"].includes(tabName);
      const typeLabel = createMagic ? game.i18n.localize("HTBAH.Magic.Ability") : game.i18n.localize(`DOCUMENT.${tabName === "effects" ? "ActiveEffect" : "Item"}`);
      createChild.setAttribute("aria-label", game.i18n.format("SIDEBAR.Create", { type: typeLabel }));
    }
    
  }

  /**
   * Setup the edit mode toggle in the header
   */
  _setupModeToggle() {
    // Only show mode toggles to users with edit permission
    if (!this.isEditable) return;

    const header = this.element.querySelector(".window-header");
    if (!header || header.querySelector(".mode-slider")) return; // Avoid duplicates

    // Create edit mode toggle
    const editToggle = document.createElement("slide-toggle");
    editToggle.checked = this._mode === this.constructor.MODES.EDIT;
    editToggle.classList.add("mode-slider");
    editToggle.dataset.tooltip = "HTBAH.SheetModeEdit";
    editToggle.setAttribute("aria-label", game.i18n.localize("HTBAH.SheetModeEdit"));
    editToggle.addEventListener("change", (event) => this._onChangeSheetMode(event, editToggle));
    editToggle.addEventListener("dblclick", event => event.stopPropagation());

    const compactToggle = document.createElement("button");
    compactToggle.type = "button";
    compactToggle.className = "htbah-view-switch";
    for (const key of ["Board", "Combat"]) {
      const part = document.createElement("span");
      part.textContent = game.i18n.localize("HTBAH.QoL." + key);
      compactToggle.append(part);
    }
    compactToggle.setAttribute("aria-pressed", String(this._compactMode));
    compactToggle.setAttribute("aria-label", game.i18n.localize("HTBAH.QoL.Combat"));
    compactToggle.addEventListener("click", event => this._onToggleCompactMode(event, compactToggle));
    compactToggle.addEventListener("dblclick", event => event.stopPropagation());

    // Add both toggles to header in correct order (edit/play first, then compact/combat)
    header.insertAdjacentElement("afterbegin", compactToggle);
    header.insertAdjacentElement("afterbegin", editToggle);

    // Update header buttons
    header.querySelectorAll(".header-button").forEach(btn => {
      const label = btn.querySelector(":scope > i").nextSibling;
      if (label && label.nodeType === Node.TEXT_NODE) {
        btn.dataset.tooltip = label.textContent;
        btn.setAttribute("aria-label", label.textContent);
        label.remove();
      }
    });
  }

  // ... rest of the methods remain the same ...
  
  /**
   * Enhanced context CSS class generation
   */
  _getContextCssClass(editable) {
    const baseClass = editable ? 'editable' : this.isEditable ? 'interactable' : 'locked';
    const activeTab = this._activeTab;
    const sidebarClass = this._getSidebarClass(activeTab);
    const actorType = this.document.type;
    return `${baseClass} ${actorType} ${sidebarClass}`;
  }

  /**
   * Get sidebar CSS class based on user preferences
   */
  _getSidebarClass(activeTab) {
    const sidebarCollapsed = game.user.getFlag('how-to-be-a-hero', 
      `sheetPrefs.character.tabs.${activeTab}.collapseSidebar`);
    return sidebarCollapsed ? ' collapsed' : '';
  }

  /**
   * Prepare portrait data
   */
  _preparePortraitData(context) {
    const showTokenPortrait = this.document.getFlag('how-to-be-a-hero', 'showTokenPortrait') === true;
    const token = this.document.isToken ? this.document.token : this.document.prototypeToken;
    
    context.portrait = {
      token: showTokenPortrait,
      src: showTokenPortrait ? token.texture.src : this.document.img,
      path: showTokenPortrait ? (this.document.isToken ? '' : 'prototypeToken.texture.src') : 'img'
    };
  }

  /**
   * Prepare health data
   */
  _prepareHealthData(context) {
    const health = this.document.system.attributes.health;
    context.healthPercentage = health.max ? (health.value / health.max) * 100 : 0;
  }

  /**
   * Prepare mana data
   */
  _prepareManaData(context) {
    const mana = this.document.system.attributes.mana;
    context.manaPercentage = mana.max ? (mana.value / mana.max) * 100 : 0;
  }

  /**
   * Prepare header items
   */
  async _prepareHeaderItems() {
    const headerItems = { ability: null, weapon: null, parry: null };
    const nameFontSize = (name) => {
      const length = [...String(name ?? "").trim()].length;
      if (length <= 12) return 12;
      if (length <= 16) return 10.5;
      if (length <= 22) return 9.5;
      if (length <= 30) return 8.5;
      return 8;
    };

    const abilityId = this.document.getFlag("how-to-be-a-hero", "headerAbility");
    const weaponId = this.document.getFlag("how-to-be-a-hero", "headerWeapon");
    const parryId = this.document.getFlag("how-to-be-a-hero", "headerParry");
    const parrySkillSetId = this.document.getFlag("how-to-be-a-hero", "headerParrySkillSet");

    if (abilityId) {
      const item = this.document.items.get(abilityId);
      if (item) {
        headerItems.ability = {
          id: item.id,
          name: item.name,
          fontSize: nameFontSize(item.name),
          img: item.system?.icon || item.img,
          fontGlyph: getItemFontGlyph(item.system?.icon || item.img, item.type),
          type: item.type
        };
      }
    }

    if (weaponId) {
      const item = this.document.items.get(weaponId);
      // A weapon remains selectable when it is stored inside a Koffer.
      if (item && item.type === "weapon") {
        headerItems.weapon = {
          id: item.id,
          name: item.name,
          fontSize: nameFontSize(item.name),
          img: item.system?.icon || item.img,
          fontGlyph: getItemFontGlyph(item.system?.icon || item.img, item.type),
          type: item.type
        };
      }
    }

    if (parrySkillSetId) {
      const skillSet = this.document.skillSetData?.[parrySkillSetId];
      if (skillSet) {
        headerItems.parry = {
          isSkillSet: true,
          skillSetId: parrySkillSetId,
          name: skillSet.label,
          value: skillSet.mod,
          fontSize: nameFontSize(skillSet.label),
          type: "skillSet"
        };
      }
    }

    // Keep the original ability-item parry slot compatible with existing worlds.
    if (!headerItems.parry && parryId) {
      const item = this.document.items.get(parryId);
      if (item) {
        headerItems.parry = {
          id: item.id,
          name: item.name,
          fontSize: nameFontSize(item.name),
          img: item.system?.icon || item.img,
          fontGlyph: getItemFontGlyph(item.system?.icon || item.img, item.type),
          type: item.type
        };
      }
    }

    return headerItems;
  }

  /**
   * Prepare effects data
   */
  async _prepareEffects(context) {
    // Conditions
    if (game.howtobeahero?.managers?.conditions) {
      context.conditions = game.howtobeahero.managers.conditions.getAllConditions().map(c => ({
        id: c.id,
        name: c.name,
        icon: c.icon,
        disabled: !game.howtobeahero.managers.conditions.isConditionActive(this.document, c)
      }));
    } else {
      console.warn('HowToBeAHero | ConditionManager not available. Skipping condition preparation.');
      context.conditions = [];
    }

    // Effects
    if (game.howtobeahero?.managers?.effects) {
      context.effects = game.howtobeahero.managers.effects.prepareActiveEffectCategories(this.document.effects);
    } else {
      console.warn('HowToBeAHero | EffectsManager not available. Skipping effects preparation.');
      context.effects = {};
    }
  }

  /**
   * Organize and classify Items for Character sheets
   */
  _prepareItems(context) {
    const allItems = this.document.items;

    // Items assigned to a container remain real Actor Items. Only their display
    // location changes, so editing, quantity changes and deletion still use the
    // normal Foundry Item document APIs.
    for (const item of allItems) {
      item.img ||= Item.DEFAULT_ICON;
      // A catalog icon is rendered with the bundled WOFF2 font in the sheet.
      // The persisted SVG path remains untouched for backward compatibility.
      item.fontGlyph = getItemFontGlyph(item.system?.icon || item.img, item.type);
      item.inventoryIcon = getInventoryIcon(item.system?.icon || item.img, item.type);
      item.ctx = this._prepareItemContext(item);
    }

    const rootItems = allItems.filter(item => !item.system?.containerId);
    const groupItems = collection => collection.filter(item => item.type === "item" || item.type === "container");
    const items = groupItems(rootItems);
    const consumables = rootItems.filter(item => item.type === "consumable");
    const weapons = rootItems.filter(item => item.type === "weapon");
    const armors = rootItems.filter(item => item.type === "armor");
    const tools = rootItems.filter(item => item.type === "tool");
    const abilities = rootItems.filter(item => item.type === "ability");
    const magicAbilities = rootItems.filter(item => item.type === "magic");

    const makeSections = (collection, includeContainers = false) => [
      { label: "HTBAH.ItemPl", dataset: { type: "item" }, items: collection.filter(item => item.type === "item" || (includeContainers && item.type === "container")) },
      { label: "HTBAH.consumablePl", dataset: { type: "consumable" }, items: collection.filter(item => item.type === "consumable") },
      { label: "HTBAH.weaponPl", dataset: { type: "weapon" }, items: collection.filter(item => item.type === "weapon") },
      { label: "HTBAH.armorPl", dataset: { type: "armor" }, items: collection.filter(item => item.type === "armor") },
      { label: "HTBAH.toolPl", dataset: { type: "tool" }, items: collection.filter(item => item.type === "tool") }
    ];

    // Create a separate panel for each Koffer. These panels intentionally sit
    // outside data-item-list="inventory" so the normal search/group/sort controls
    // never pull contained items back into the character's carried inventory.
    context.containerPanels = allItems
      .filter(item => item.type === "container" && !item.system?.containerId)
      .map(container => {
        const contents = allItems.filter(item => item.system?.containerId === container.id);
        const sections = makeSections(contents);
        for (const section of sections) {
          section.items.sort((a, b) => (a.sort || 0) - (b.sort || 0));
        }
        return {
          id: container.id,
          name: container.name,
          itemCount: contents.length,
          sections
        };
      });

    // Attach to context
    context.skillSets = this.document.skillSetData || {};
    context.items = items;
    context.consumables = consumables;
    context.weapons = weapons;
    context.armors = armors;
    context.tools = tools;
    context.abilities = abilities;
    context.magicAbilities = magicAbilities.sort((a, b) => (a.sort || 0) - (b.sort || 0));

    context.sections = makeSections(rootItems, true);
    for (const section of context.sections) {
      section.items.sort((a, b) => (a.sort || 0) - (b.sort || 0));
    }
  }

  /**
   * Prepare item context for template usage
   * @param {Item} item - The item to prepare context for
   * @returns {Object} Context object for the item
   */
  _prepareItemContext(item) {
    const ctx = {};

    // Weapons use their own action: the sword control selects the active
    // weapon in the top header slot. Armor keeps the existing equipped flag,
    // which is what contributes to the character's armor value.
    if (["weapon", "armor"].includes(item.type) && !item.system?.containerId) {
      const isWeapon = item.type === "weapon";
      const activeWeaponId = isWeapon
        ? this.document.getFlag("how-to-be-a-hero", "headerWeapon")
        : null;
      const isEquipped = isWeapon
        ? activeWeaponId === item.id
        : Boolean(item.system.equipped);
      ctx.equip = {
        applicable: true,
        kind: item.type,
        action: isWeapon ? "equipWeapon" : "equipArmor",
        active: isEquipped,
        cls: isEquipped ? "active" : "",
        title: isEquipped ? "HTBAH.Unequip" : "HTBAH.Equip",
        disabled: false
      };
    }

    // Prepare rollable context - abilities are always rollable, others need rollable property set to true
    const rollableClasses = [];
    if (!item.system?.containerId && this.isEditable && (item.type === "weapon" || item.type === "ability" || item.system.rollable === true)) {
      rollableClasses.push("rollable");
    }
    ctx.rollableClass = rollableClasses.join(" ");

    // Prepare subtitle for display
    ctx.subtitle = this._getItemSubtitle(item);
    const preset = quickItems(game.i18n.lang).find(p => p.path === item.system.icon && p.type === item.type);
    if (!ctx.subtitle && preset && preset.label.toLowerCase() !== item.name.toLowerCase()) ctx.category = preset.label;
    if (item.type === "magic") {
      const remaining = Number(this.document.system.attributes.mana?.value || 0) - Number(item.system.manaCost || 0);
      ctx.manaAfter = Math.abs(remaining);
      ctx.manaShort = remaining < 0;
    }

    return ctx;
  }

  /**
   * Prepare favorites for display
   */
  async _prepareFavorites() {
    const favoritePromises = this.document.system.favorites.map(async f => {
      const { id, type, sort } = f;
      const favorite = await fromUuid(id);
      if (!favorite && ((type === "item") || (type === "effect"))) return null;

      let data;
      if (type === "item") data = await favorite.system.getFavoriteData();
      else if (type === "effect") data = await favorite.getFavoriteData();
      else data = await this._getFavoriteData(type, id);
      if (!data) return null;

      let { img, title, subtitle, value, uses, quantity, modifier, passive, save, range, reference, toggle, suppressed, level } = data;
      const fontGlyph = getItemFontGlyph(favorite.system?.icon || img, favorite.type);

      const css = [];
      if (uses) css.push("uses");
      else if (modifier !== undefined) css.push("modifier");
      else if (save?.dc) css.push("save");
      else if (value !== undefined) css.push("value");

      if (toggle === false) css.push("disabled");
      if (uses?.max > 100) css.push("uses-sm");
      
      if (modifier !== undefined) {
        const value = Number(modifier.replace?.(/\s+/g, "") ?? modifier);
        if (!isNaN(value)) modifier = { abs: Math.abs(value), sign: value < 0 ? "-" : "+" };
      }

      const rollableClass = [];
      // Abilities are always rollable when editable, items only if they have rollable property set to true
      if (this.isEditable && (type === "ability" || (type === "item" && favorite.system?.rollable === true) || (type === "tool"))) {
        rollableClass.push("rollable");
      }
      if (type === "ability") rollableClass.push("ability-name");
      else if (type === "tool") rollableClass.push("tool-name");

      if (suppressed) subtitle = game.i18n.localize("HTBAH.Suppressed");
      
      const finalRollableClass = rollableClass.filterJoin(" ");
      
      return {
        id, img, fontGlyph, type, title, value, uses, sort, save, modifier, passive, range, reference, suppressed, level,
        itemId: type === "item" ? favorite.id : null,
        effectId: type === "effect" ? favorite.id : null,
        parentId: (type === "effect") && (favorite.parent !== favorite.target) ? favorite.parent.id : null,
        preparationMode: type === "slots" ? id === "pact" ? "pact" : "prepared" : null,
        key: (type === "ability") || (type === "tool") ? id : null,
        toggle: toggle === undefined ? null : { applicable: true, value: toggle },
        quantity: quantity > 1 ? quantity : "",
        rollableClass: finalRollableClass,
        css: css.filterJoin(" "),
        bareName: type === "slots",
        subtitle: Array.isArray(subtitle) ? subtitle.filterJoin(" &bull; ") : subtitle
      };
    });

    const resolvedFavorites = (await Promise.all(favoritePromises)).filter(f => f !== null);
    return resolvedFavorites;
  }

  /**
   * Get favorite data for a specific type and ID
   */
  async _getFavoriteData(type, id) {
    switch(type) {
      case 'effect':
        const effect = await fromUuid(id);
        if (!effect) return null;
        return {
          img: effect.img ?? effect.icon,
          title: effect.name ?? effect.label,
          subtitle: effect.description,
          toggle: !effect.disabled
        };
        
      default:
        const item = await fromUuid(id);
        if (!item) return null;
        return {
          img: item.system?.icon || item.img,
          fontGlyph: getItemFontGlyph(item.system?.icon || item.img, item.type),
          title: item.name,
          subtitle: this._getItemSubtitle(item),
          value: item.system.value,
          uses: item.system.uses,
          quantity: item.system.quantity,
          toggle: item.system.equipped !== undefined ? item.system.equipped : undefined
        };
    }
  }

  /**
   * Get subtitle for an item
   */
  _getItemSubtitle(item) {
    switch(item.type) {
      case 'weapon':
        return `${item.system.formula}`;
      case 'armor':
        return `${game.i18n.localize("HTBAH.ArmorClass")}: ${item.system.armor}`;
      case 'tool':
      case 'consumable':
      case 'item':
        return item.system.type || null;
      default:
        return null;
    }
  }

  /**
   * Initialize tooltips
   */
  _initializeTooltips() {
    this.element.querySelectorAll(".item-tooltip").forEach(this._applyItemTooltips.bind(this));
    this.element.querySelectorAll("[data-reference-tooltip]").forEach(this._applyReferenceTooltips.bind(this));
  }

  /**
   * Setup form input handling for ApplicationV2
   */
  _setupFormHandling() {
    
    // Handle all input changes for automatic saving
    this.element.querySelectorAll('input[type="text"], input[type="number"], textarea, select').forEach(input => {
      // Skip inputs that shouldn't auto-save (like search fields)
      if (input.name && (input.name.startsWith('system.') || input.name === 'name')) {
        input.addEventListener('change', this._onFormInput.bind(this));

      }
    });
  }

  /**
   * Handle form input changes
   */
  async _onFormInput(event) {
    const target = event.target;
    const name = target.name;
    const value = target.value;
    
    // Check if this is an item input (has data-item-id)
    const itemId = target.dataset.itemId;
    if (itemId) {
      // This is an item input, update the embedded item
      const item = this.document.items.get(itemId);
      if (!item) {
        console.warn(`HowToBeAHero | Item ${itemId} not found`);
        return;
      }
      
      // Handle different data types for item updates
      let processedValue = value;
      if (target.dataset.dtype === "Number" || target.type === "number") {
        processedValue = Number(value) || 0;
      } else if (target.dataset.dtype === "Boolean" || target.type === "checkbox") {
        processedValue = target.checked;
      }
      
      const updateData = { [name]: processedValue };
      
      try {
        await item.update(updateData);
      } catch (error) {
        console.error("HowToBeAHero | Error updating item:", error);
        ui.notifications.error("Failed to save item changes.");
      }
      return;
    }
    
    // Actor input handling
    if (!name || !(name.startsWith('system.') || name === 'name')) return;
    
    // Create update data
    const updateData = {};
    
    // Handle different data types
    let processedValue = value;
    if (target.dataset.dtype === "Number" || target.type === "number") {
      processedValue = Number(value) || 0;
    } else if (target.dataset.dtype === "Boolean" || target.type === "checkbox") {
      processedValue = target.checked;
    }
    
    updateData[name] = processedValue;
    
    try {
      await this.document.update(updateData);
    } catch (error) {
      console.error("HowToBeAHero | Error updating actor:", error);
      ui.notifications.error("Failed to save changes.");
    }
  }

  /**
   * Initialize drag and drop
   */
  _initializeDragDrop() {
    this.element.querySelectorAll('li.item[data-item-id], .container-inventory-panel li.item[data-item-id]').forEach(li => {
      if (!li.classList.contains('inventory-header')) {
        li.setAttribute('draggable', true);
        li.addEventListener('dragstart', this.dragDropHandler.onDragStart.bind(this.dragDropHandler), true);
        li.addEventListener('dragend', this.dragDropHandler.onDragEnd.bind(this.dragDropHandler), true);
      }
    });

    // Category headings are explicit drag sources. Capture-phase listeners make
    // the custom category payload run before Foundry's generic Item drag hooks.
    this.element.querySelectorAll('.skillSet-check[data-skillset], .compact-skillset-button[data-skillset]').forEach(source => {
      source.setAttribute('draggable', 'true');
      if (!source.dataset.htbahDragBound) {
        source.addEventListener('dragstart', this.dragDropHandler.onDragStart.bind(this.dragDropHandler), true);
        source.addEventListener('dragend', this.dragDropHandler.onDragEnd.bind(this.dragDropHandler), true);
        source.dataset.htbahDragBound = 'true';
      }
    });

    this.element.querySelectorAll('.favorites, .header-stat-column[data-slot], .skillSet-category, .items-section').forEach(zone => {
      if (zone.dataset.htbahDropBound) return;
      zone.addEventListener('dragover', this.dragDropHandler.onDragOver.bind(this.dragDropHandler), true);
      zone.addEventListener('dragleave', this.dragDropHandler.onDragLeave.bind(this.dragDropHandler), true);
      zone.addEventListener('drop', this.dragDropHandler.onDrop.bind(this.dragDropHandler), true);
      zone.dataset.htbahDropBound = 'true';
    });

    // Add the entire sheet as a drop zone for item exchanges with other characters
    this.element.addEventListener('dragover', this.dragDropHandler.onDragOver.bind(this.dragDropHandler));
    this.element.addEventListener('dragleave', this.dragDropHandler.onDragLeave.bind(this.dragDropHandler));
    this.element.addEventListener('drop', this.dragDropHandler.onDrop.bind(this.dragDropHandler));
  }

  /**
   * Handle tab changes
   */
  _onChangeTab(event, tabs, active) {
    if (active) {
      this._activateTab(active);
    }
  }

  /**
   * Handle sheet mode changes
   */
  async _onChangeSheetMode(event, target) {
    const { MODES } = this.constructor;
    const toggle = target;
    const label = game.i18n.localize(`HTBAH.SheetMode${toggle.checked ? "Edit" : "Play"}`);
    toggle.dataset.tooltip = label;
    toggle.setAttribute("aria-label", label);
    this._mode = toggle.checked ? MODES.EDIT : MODES.PLAY;
    
    await this.submit();
    this.render();
  }

  /**
   * Handle compact mode toggle
   */
  async _onToggleCompactMode(event, target) {
    this._compactMode = !this._compactMode;
    target?.setAttribute("aria-pressed", String(this._compactMode));

    // Save preference
    const key = `character${this.document.limited ? ":limited" : ""}`;
    await game.user.setFlag("how-to-be-a-hero", `sheetPrefs.${key}.compactMode`, this._compactMode);

    // Add/remove CSS class for styling
    this.element.classList.toggle("compact", this._compactMode);

    // Update tooltip
    const label = game.i18n.localize(`HTBAH.CompactMode${this._compactMode ? "On" : "Off"}`);
    if (target) target.dataset.tooltip = label;

    // Re-render to update template
    this.render();
  }

  /**
   * Handle initiative rolls
   */
  async _onRollInitiative(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;
    return this.document.rollInitiative({createCombatants: true});
  }

  /**
   * Handle header ability rolls
   */
  async _onRollHeaderAbility(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;

    const abilityId = this.document.getFlag("how-to-be-a-hero", "headerAbility");
    if (!abilityId) return;

    const item = this.document.items.get(abilityId);
    if (!item) return;

    return item.roll();
  }

  /**
   * Handle header weapon rolls
   */
  async _onRollHeaderWeapon(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;

    const weaponId = this.document.getFlag("how-to-be-a-hero", "headerWeapon");
    if (!weaponId) return;

    const item = this.document.items.get(weaponId);
    if (!item) return;

    return item.roll();
  }

  /**
   * Handle header parry rolls
   */
  async _onRollHeaderParry(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;

    const parryId = this.document.getFlag("how-to-be-a-hero", "headerParry");
    if (!parryId) return;

    const item = this.document.items.get(parryId);
    if (!item) return;

    return item.roll();
  }

  /**
   * Handle HP editing toggle
   */
  async _onToggleEditHP(event, target) {
    const isEditMode = this._mode === this.constructor.MODES.EDIT;
    if (isEditMode) return;
    
    const hasPermission = this.document.isOwner || game.user.isGM;
    if (!hasPermission) return;

    const container = target.closest(".hit-points");
    const input = container.querySelector("input[name='system.attributes.health.value']");
    const value = container.querySelector(".value");

    const shouldEdit = target.dataset.edit === "true";
    
    if (shouldEdit) {
      value.style.display = "none";
      input.style.display = "inline";
      input.focus();
      input.select();
      target.dataset.edit = "false";
    } else {
      value.style.display = "inline";
      input.style.display = "none";
      target.dataset.edit = "true";

      if (input.value !== value.textContent) {
        await this.document.update({
          "system.attributes.health.value": Math.clamped(
            parseInt(input.value) || 0,
            0,
            this.document.system.attributes.health.max
          )
        });
      }
    }
  }

  /**
   * Handle Mana editing toggle
   */
  async _onToggleEditMana(event, target) {
    const isEditMode = this._mode === this.constructor.MODES.EDIT;
    if (isEditMode) return;
    
    const hasPermission = this.document.isOwner || game.user.isGM;
    if (!hasPermission) return;

    const container = target.closest(".mana-points");
    const input = container.querySelector("input[name='system.attributes.mana.value']");
    const value = container.querySelector(".value");

    const shouldEdit = target.dataset.edit === "true";
    
    if (shouldEdit) {
      value.style.display = "none";
      input.style.display = "inline";
      input.focus();
      input.select();
      target.dataset.edit = "false";
    } else {
      value.style.display = "inline";
      input.style.display = "none";
      target.dataset.edit = "true";

      if (input.value !== value.textContent) {
        await this.document.update({
          "system.attributes.mana.value": Math.clamped(
            parseInt(input.value) || 0,
            0,
            this.document.system.attributes.mana.max
          )
        });
      }
    }
  }

  /**
   * Handle skill set rolls
   */
  async _onRollSkillSet(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;

    const skillSetId = target.dataset.skillset;
    this.document.rollSkillSet(skillSetId, { event });
  }

  /**
   * Handle item actions (edit, delete, roll, etc.)
   */
  async _onItemAction(event, target) {
    const itemId = target.closest("[data-item-id]")?.dataset.itemId;
    const action = target.dataset.subAction || target.dataset.action;
    const item = this.document.items.get(itemId);

    if (!item && action !== "roll") return;

    switch (action) {
      case "edit":
        item?.sheet.render(true);
        break;
      case "delete":
        item?.deleteDialog();
        break;
      case "roll":
      case "rollItem":
        if (!this.document.isOwner && !game.user.isGM) return;
        // The small die button in each ability row routes through the same
        // item roll workflow as the other roll controls (bonus dialog + D100).
        if (item) return item.roll();
        break;
      case "equipWeapon": {
        if (!item || item.type !== "weapon" || item.system?.containerId) return;
        if (!this.document.isOwner && !game.user.isGM) return;

        const activeWeaponId = this.document.getFlag("how-to-be-a-hero", "headerWeapon");
        if (activeWeaponId === item.id) {
          await item.update({ "system.equipped": false });
          await this.document.unsetFlag("how-to-be-a-hero", "headerWeapon");
          return;
        }
        return this._setHeaderItem("weapon", item.id);
      }
      case "equipArmor":
        if (item && item.type === "armor" && !item.system?.containerId
          && (this.document.isOwner || game.user.isGM)) {
          return item.update({ "system.equipped": !item.system.equipped });
        }
        break;
      case "equip": // Backwards-compatible path for older rendered controls.
        if (item && !item.system?.containerId && item.type === "weapon") {
          return this._setHeaderItem("weapon", item.id);
        }
        if (item && !item.system?.containerId && item.type === "armor"
          && (this.document.isOwner || game.user.isGM)) {
          return item.update({ "system.equipped": !item.system.equipped });
        }
        break;
    }
  }

  /** Use a magic ability and publish its usage to chat. */
  async _onUseMagic(event, target) {
    event.preventDefault();
    const itemId = target.closest("[data-item-id]")?.dataset.itemId || target.dataset.itemId;
    const item = this.document.items.get(itemId);
    if (!item || item.type !== "magic") return;
    if (!game.user.isGM && !this.document.isOwner) {
      ui.notifications.warn(game.i18n.localize("HTBAH.ApplyDamageNoPermission"));
      return;
    }
    return item.useMagic();
  }

  /**
   * Handle effect actions
   */
  _onEffectAction(event, target) {
    const effectData = target.closest("[data-effect-id]")?.dataset ?? {};
    const effectId = effectData.effectId;
    const action = target.dataset.subAction || target.dataset.action;
    const effect = effectData.parentId
      ? this.document.items.get(effectData.parentId)?.effects?.get(effectId)
      : this.document.effects.get(effectId);

    if (!effect) return;

    switch (action) {
      case "edit":
        effect.sheet.render(true);
        break;
      case "delete":
        effect.deleteDialog();
        break;
      case "end":
        effect.delete();
        break;
      case "toggle":
        effect.update({ disabled: !effect.disabled });
        break;
    }
  }

  /**
   * Handle condition toggling
   */
  _onToggleCondition(event, target) {
    const conditionId = target.dataset.conditionId;
    if (game.howtobeahero?.managers?.conditions) {
      game.howtobeahero.managers.conditions.toggleCondition(this.document, conditionId);
    }
  }

  /**
   * Handle quantity adjustments
   */
  async _onAdjustQuantity(event, target) {
    const itemId = target.closest("[data-item-id]")?.dataset.itemId;
    const direction = target.dataset.direction;
    const item = this.document.items.get(itemId);

    if (!item) return;

    const currentQuantity = item.system.quantity || 0;
    const newQuantity = direction === "increase" ? currentQuantity + 1 : Math.max(0, currentQuantity - 1);
    
    await item.update({ "system.quantity": newQuantity });
  }

  /**
   * Handle using favorites
   */
  async _onUseFavorite(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;

    const { favoriteId } = target.closest("[data-favorite-id]").dataset;
    const favorite = await fromUuid(favoriteId, { relative: this.document });

    if (favorite instanceof Item) {
      return favorite.roll();
    }
    if (favorite instanceof ActiveEffect) {
      return favorite.update({ disabled: !favorite.disabled });
    }
  }

  /**
   * Handle removing header items
   */
  async _onRemoveHeaderItem(event, target) {
    const action = target.dataset.action;
    let slot, flagKey;
    
    if (action === "removeSkill") {
      slot = "ability";
      flagKey = "headerAbility";
    } else if (action === "removeWeapon") {
      slot = "weapon"; 
      flagKey = "headerWeapon";
    } else if (action === "removeParry") {
      slot = "parry";
      flagKey = "headerParry";
    }
    
    if (action === "removeParry") {
      await this.document.unsetFlag("how-to-be-a-hero", "headerParrySkillSet");
    }
    if (action === "removeWeapon") {
      const activeWeaponId = this.document.getFlag("how-to-be-a-hero", "headerWeapon");
      const activeWeapon = activeWeaponId ? this.document.items.get(activeWeaponId) : null;
      if (activeWeapon?.type === "weapon" && activeWeapon.system?.equipped) {
        await activeWeapon.update({ "system.equipped": false });
      }
    }
    return this.document.unsetFlag("how-to-be-a-hero", flagKey);
  }

  /**
   * Set header item for a specific slot
   * @param {string} slot - The slot type ("ability", "weapon", or "parry")
   * @param {string} itemId - The ID of the item to set
   */
  async _setHeaderItem(slot, itemId) {
    
    // Validate the item exists and belongs to this actor
    const item = this.document.items.get(itemId);
    if (!item) {
      console.warn(`Item ${itemId} not found on actor ${this.document.name}`);
      ui.notifications.warn("Item not found on this character.");
      return false;
    }
    
    // Validate item type for the slot
    if (slot === "ability" && item.type !== "ability") {
      console.warn(`Cannot set ${item.type} item in ability slot`);
      ui.notifications.warn("Only abilities can be placed in the ability slot.");
      return false;
    }
    
    if (slot === "weapon" && item.type !== "weapon") {
      console.warn(`Cannot set ${item.type} item in weapon slot`);
      ui.notifications.warn("Only weapons can be placed in the weapon slot.");
      return false;
    }

    if (slot === "parry" && item.type !== "ability") {
      console.warn(`Cannot set ${item.type} item in parry slot`);
      ui.notifications.warn("Only abilities can be placed in the parry slot.");
      return false;
    }
    
    // A weapon selected for the header is also considered equipped. Replacing
    // the selected weapon clears the previous header weapon's equipped state.
    if (slot === "weapon") {
      const previousWeaponId = this.document.getFlag("how-to-be-a-hero", "headerWeapon");
      if (previousWeaponId && previousWeaponId !== itemId) {
        const previousWeapon = this.document.items.get(previousWeaponId);
        if (previousWeapon?.type === "weapon" && previousWeapon.system?.equipped) {
          await previousWeapon.update({ "system.equipped": false });
        }
      }
      if (!item.system?.equipped) {
        await item.update({ "system.equipped": true });
      }
    }

    // Set the appropriate flag.
    let flagKey;
    if (slot === "ability") flagKey = "headerAbility";
    else if (slot === "weapon") flagKey = "headerWeapon";
    else if (slot === "parry") flagKey = "headerParry";

    if (slot === "parry") {
      await this.document.unsetFlag("how-to-be-a-hero", "headerParrySkillSet");
    }
    return this.document.setFlag("how-to-be-a-hero", flagKey, itemId);
  }

  /**
   * Set a category value (Handeln/Wissen/Soziales) in the Parade header slot.
   * Only the three real skill-set keys are accepted; no game data is rewritten.
   */
  async _setHeaderSkillSet(slot, skillSetId) {
    if (slot !== "parry") return false;
    const allowed = new Set(["action", "knowledge", "social"]);
    if (!allowed.has(String(skillSetId))) return false;
    if (!this.document.skillSetData?.[skillSetId]) {
      ui.notifications.warn("Diese Kategorie ist für den Charakter nicht verfügbar.");
      return false;
    }
    await this.document.unsetFlag("how-to-be-a-hero", "headerParry");
    return this.document.setFlag("how-to-be-a-hero", "headerParrySkillSet", skillSetId);
  }

  /**
   * Handle favorite removal
   */
  _onRemoveFavorite(event, target) {
    const { favoriteId } = target.closest("[data-favorite-id]")?.dataset ?? {};
    if (!favoriteId) return;
    return this.document.system.removeFavorite(favoriteId);
  }

  /**
   * Handle document creation
   */
  async _onCreateDocument(event, target) {
    const documentClass = target.dataset.documentClass ?? "Item";
    const requestedType = target.dataset.type ?? "item";

    let systemData = {};
    try {
      const rawSystem = target.dataset.system;
      if (rawSystem) systemData = JSON.parse(rawSystem);
    } catch (err) {
      console.warn("Invalid JSON in data-system attribute:", target.dataset.system, err);
    }

    // Ability creation and other specialized actions retain the original type flow.
    const chooseItemType = documentClass === "Item" && requestedType === "item";
    return new Promise(resolve => {
      const dialog = new NameInputDialog({
        defaultName: "",
        initialType: chooseItemType ? "" : requestedType,
        itemPicker: chooseItemType,
        onSubmit: async selection => {
          const data = chooseItemType
            ? { name: selection.name, type: selection.type, system: { ...systemData, icon: selection.icon } }
            : { name: selection, type: requestedType, system: systemData };
          try {
            const created = await this.document.createEmbeddedDocuments(documentClass, [data]);
            if (requestedType === "magic" && created[0]) created[0].sheet.render(true);
            resolve(created);
          } catch (error) {
            console.error("HowToBeAHero | Could not create child document:", error);
            ui.notifications.error(game.i18n.localize("HTBAH.Magic.CreateFailed"));
            resolve([]);
          }
        }
      });
      dialog.render(true);
    });
  }

  /**
   * Open or close a Koffer sub-inventory without changing the main inventory tab.
   */
  _onToggleContainer(event, target) {
    event.preventDefault();
    const containerId = target.dataset.containerId || target.closest("[data-item-id]")?.dataset.itemId;
    if (!containerId) return;

    const panel = [...this.element.querySelectorAll(".container-inventory-panel")]
      .find(element => element.dataset.containerPanel === containerId);
    if (!panel) return;

    const shouldOpen = panel.hidden;
    this._openContainerId = shouldOpen ? containerId : null;
    this.element.querySelectorAll(".container-inventory-panel").forEach(element => {
      element.hidden = true;
    });
    this.element.querySelectorAll('[data-action="toggleContainer"]').forEach(button => {
      button.setAttribute("aria-expanded", String(button.dataset.containerId === containerId && shouldOpen));
    });
    panel.hidden = !shouldOpen;
  }

  /**
   * Handle portrait display or editing
   */
  _onShowPortrait(event, target) {
    const showTokenPortrait = this.document.getFlag("how-to-be-a-hero", "showTokenPortrait") === true;
    const token = this.document.isToken ? this.document.token : this.document.prototypeToken;
    const img = showTokenPortrait ? token.texture.src : this.document.img;
    
    // If in edit mode, open file picker to change the image
    if (this._mode === this.constructor.MODES.EDIT) {
      const fp = new FilePicker({
        type: "image",
        current: img,
        callback: (path) => {
          if (showTokenPortrait) {
            // Update token image
            const updateData = this.document.isToken 
              ? { "texture.src": path }
              : { "prototypeToken.texture.src": path };
            this.document.update(updateData);
          } else {
            // Update actor image
            this.document.update({ img: path });
          }
        }
      });
      fp.render(true);
    } else {
      // In play mode, show the image popup
      new ImagePopout(img, { title: this.document.name, uuid: this.document.uuid }).render(true);
    }
  }

  /**
   * Apply item tooltips
   */
  _applyItemTooltips(element) {
    if ("tooltip" in element.dataset) return;
    const target = element.closest("[data-item-id], [data-uuid]");
    let uuid = target.dataset.uuid;
    if (!uuid) {
      const item = this.document.items.get(target.dataset.itemId);
      uuid = item?.uuid;
    }
    if (!uuid) return;
    element.dataset.tooltip = `
      <section class="loading" data-uuid="${uuid}"><i class="fas fa-spinner fa-spin-pulse"></i></section>
    `;
    element.dataset.tooltipClass = "how-to-be-a-hero-tooltip item-tooltip";
    element.dataset.tooltipDirection ??= "LEFT";
  }

  /**
   * Apply reference tooltips
   */
  _applyReferenceTooltips(element) {
    if ("tooltip" in element.dataset) return;
    const uuid = element.dataset.referenceTooltip;
    element.dataset.tooltip = `
      <section class="loading" data-uuid="${uuid}"><i class="fas fa-spinner fa-spin-pulse"></i></section>
    `;
  }

  /**
   * Handle window resize
   */
  _onResize(event) {
    super._onResize(event);
    if (this._compactMode) return;
    const { width, height } = this.position;
    const key = `character${this.document.limited ? ":limited" : ""}`;
    game.user.setFlag("how-to-be-a-hero", `sheetPrefs.${key}`, { width, height });
  }

  /**
   * Handle drop events for favorites and header items
   */
  async _onDropItem(event, data) {
    if (!event.target.closest(".favorites")) {
      // Check if this is a same-actor drop to prevent duplication
      if (data.type === "Item" && data.sourceActorId === this.document.id) {
        return false; // Prevent the default behavior
      }
      return super._onDropItem(event, data);
    }
    
    // For favorites, store the reference
    event.preventDefault();
    const itemId = data.uuid.split('.').pop();
    const item = this.document.items.get(itemId);
    return this._onDropFavorite(event, { type: item?.type || "item", id: itemId });
  }

  /**
   * Handle dropping favorites
   */
  async _onDropFavorite(event, favorite) {
    event.preventDefault();
    event.stopPropagation();

    // Check if it's already a favorite
    if (this.document.system.hasFavorite(favorite.id)) {
      return this._onSortFavorites(event, favorite.id);
    }

    // Add as favorite using the item ID
    const item = this.document.items.get(favorite.id);
    return this.document.system.addFavorite({
      type: item?.type || "item",
      id: `Actor.${this.document.id}.Item.${favorite.id}`
    });
  }

  /**
   * Handle sorting favorites
   */
  async _onSortFavorites(event, srcId) {
    const dropTarget = event.target.closest("[data-favorite-id]");
    if (!dropTarget) return;
    
    const targetId = dropTarget.dataset.favoriteId;
    if (srcId === targetId) return;

    const favorites = await Promise.all(this.document.system.favorites.map(async f => {
      if (f.id === targetId || f.id === srcId) {
        const resolved = await fromUuid(f.id);
        return { ...f, resolved };
      }
      return f;
    }));

    const source = favorites.find(f => f.id === srcId);
    const target = favorites.find(f => f.id === targetId);
    const siblings = favorites.filter(f => f.id !== srcId);

    const updates = SortingHelpers.performIntegerSort(source, { target, siblings });
    const favoritesMap = favorites.reduce((map, f) => map.set(f.id, { ...f }), new Map());
    
    for (const { target, update } of updates) {
      const favorite = favoritesMap.get(target.id);
      foundry.utils.mergeObject(favorite, update);
    }

    return this.document.update({ "system.favorites": Array.from(favoritesMap.values()) });
  }

  /**
   * Roll header ability item
   */
  async _onRollHeaderAbility(event, target) {
    const item = this.document.items.get(this.document.getFlag("how-to-be-a-hero", "headerAbility"));
    if (!item) return;
    return item.roll();
  }

  /**
   * Roll header weapon item
   */
  async _onRollHeaderWeapon(event, target) {
    const item = this.document.items.get(this.document.getFlag("how-to-be-a-hero", "headerWeapon"));
    if (!item) return;
    return item.roll();
  }

  /**
   * Roll header parry item with parry context
   */
  async _onRollHeaderParry(event, target) {
    const item = this.document.items.get(this.document.getFlag("how-to-be-a-hero", "headerParry"));
    if (!item) return;
    return item.roll({ isParry: true });
  }

  async _onRollHeaderParrySkillSet(event, target) {
    if (!this.document.isOwner && !game.user.isGM) return;
    const skillSetId = this.document.getFlag("how-to-be-a-hero", "headerParrySkillSet");
    if (!skillSetId) return;
    return this.document.rollSkillSet(skillSetId, { isParry: true });
  }

  /**
   * Roll initiative for this actor
   */
  async _onRollInitiative(event, target) {
    return this.document.rollInitiative({ createCombatants: true });
  }

  /**
   * Toggle hit points edit mode
   */
  _onToggleEditHP(event, target) {
    const isEditing = target.dataset.edit === "true";
    const input = target.querySelector('input[name="system.attributes.health.value"]');
    const span = target.querySelector('.value');
    
    if (isEditing) {
      span.style.display = 'none';
      input.style.display = 'inline';
      input.focus();
      target.dataset.edit = "false";
    } else {
      span.style.display = 'inline';
      input.style.display = 'none';
      target.dataset.edit = "true";
    }
  }

  /**
   * Toggle mana points edit mode
   */
  _onToggleEditMana(event, target) {
    const isEditing = target.dataset.edit === "true";
    const input = target.querySelector('input[name="system.attributes.mana.value"]');
    const span = target.querySelector('.value');
    
    if (isEditing) {
      span.style.display = 'none';
      input.style.display = 'inline';
      input.focus();
      target.dataset.edit = "false";
    } else {
      span.style.display = 'inline';
      input.style.display = 'none';
      target.dataset.edit = "true";
    }
  }
}