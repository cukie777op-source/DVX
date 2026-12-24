// Copyright 2026 The DVX Browser Authors
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {CrLitElement} from 'chrome://resources/lit/v3_0/lit.rollup.js';

import {getCss} from './dvx_dashboard.css.js';
import {getHtml} from './dvx_dashboard.html.js';

interface DvxShortcut {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
}

const DEFAULT_SHORTCUTS: DvxShortcut[] = [
  {id: 'steam', title: 'STEAM', description: 'Loja de jogos', url: 'https://store.steampowered.com/', icon: '🎮'},
  {id: 'epic', title: 'EPIC GAMES', description: 'Jogos e ofertas', url: 'https://store.epicgames.com/', icon: '🕹️'},
  {id: 'roblox', title: 'ROBLOX', description: 'Experiências', url: 'https://www.roblox.com/', icon: '⬜'},
  {id: 'minecraft', title: 'MINECRAFT', description: 'Portal oficial', url: 'https://www.minecraft.net/', icon: '⛏️'},
  {id: 'discord', title: 'DISCORD', description: 'Comunidade', url: 'https://discord.com/app', icon: '💬'},
  {id: 'downloads', title: 'DOWNLOADS', description: 'Seus arquivos', url: 'chrome://downloads/', icon: '⬇️'},
  {id: 'extensions', title: 'EXTENSÕES', description: 'Seus complementos', url: 'chrome://extensions/', icon: '🧩'},
  {id: 'boost', title: 'DVX BOOST', description: 'Memória e desempenho', url: 'chrome://settings/performance', icon: '⚡'},
  {id: 'shield', title: 'DVX SHIELD', description: 'Privacidade e segurança', url: 'chrome://settings/security', icon: '🛡️'},
  {id: 'history', title: 'HISTÓRICO', description: 'Páginas visitadas', url: 'chrome://history/', icon: '🕘'},
  {id: 'bookmarks', title: 'FAVORITOS', description: 'Sites salvos', url: 'chrome://bookmarks/', icon: '⭐'},
  {id: 'settings', title: 'CONFIGURAÇÕES', description: 'Personalizar navegador', url: 'chrome://settings/', icon: '⚙️'},
];

const SHORTCUTS_STORAGE_KEY = 'dvx-browser-shortcuts-v1';
const THEME_STORAGE_KEY = 'dvx-browser-theme-v1';

export class DvxDashboardElement extends CrLitElement {
  static get is() {
    return 'dvx-dashboard';
  }

  static override get styles() {
    return getCss();
  }

  static override get properties() {
    return {
      time_: {type: String},
      date_: {type: String},
      shortcuts_: {type: Array},
      editing_: {type: Boolean},
      theme_: {type: String},
      showAddForm_: {type: Boolean},
      newTitle_: {type: String},
      newUrl_: {type: String},
      errorMessage_: {type: String},
    };
  }

  accessor time_: string = '';
  accessor date_: string = '';
  accessor shortcuts_: DvxShortcut[] = DEFAULT_SHORTCUTS.map(item => ({...item}));
  accessor editing_: boolean = false;
  accessor theme_: string = 'light';
  accessor showAddForm_: boolean = false;
  accessor newTitle_: string = '';
  accessor newUrl_: string = '';
  accessor errorMessage_: string = '';

  private clockTimer_: number|null = null;

  override connectedCallback() {
    super.connectedCallback();
    this.restoreShortcuts_();
    this.restoreTheme_();
    this.updateClock_();
    this.clockTimer_ = window.setInterval(() => this.updateClock_(), 1000);
  }

  override disconnectedCallback() {
    if (this.clockTimer_ !== null) {
      window.clearInterval(this.clockTimer_);
      this.clockTimer_ = null;
    }
    super.disconnectedCallback();
  }

  override render() {
    return getHtml.bind(this)();
  }

  private updateClock_() {
    const now = new Date();
    this.time_ = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(now);
    this.date_ = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(now);
  }

  private restoreShortcuts_() {
    try {
      const saved = localStorage.getItem(SHORTCUTS_STORAGE_KEY);
      if (!saved) {
        return;
      }
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length <= 24 &&
          parsed.every(item => this.isValidShortcut_(item))) {
        this.shortcuts_ = parsed;
      }
    } catch {
      this.shortcuts_ = DEFAULT_SHORTCUTS.map(item => ({...item}));
    }
  }

  private isValidShortcut_(item: unknown): item is DvxShortcut {
    if (!item || typeof item !== 'object') {
      return false;
    }
    const shortcut = item as Record<string, unknown>;
    if (typeof shortcut.id !== 'string' || typeof shortcut.title !== 'string' ||
        typeof shortcut.description !== 'string' ||
        typeof shortcut.url !== 'string' || typeof shortcut.icon !== 'string') {
      return false;
    }
    try {
      const url = new URL(shortcut.url);
      return url.protocol === 'https:' || url.protocol === 'http:' ||
          shortcut.url.startsWith('chrome://');
    } catch {
      return false;
    }
  }

  private saveShortcuts_() {
    try {
      localStorage.setItem(SHORTCUTS_STORAGE_KEY, JSON.stringify(this.shortcuts_));
    } catch {
      this.errorMessage_ = 'Não foi possível salvar os atalhos neste perfil.';
    }
  }

  private restoreTheme_() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      this.theme_ = saved === 'dark' ? 'dark' : 'light';
    } catch {
      this.theme_ = 'light';
    }
    this.applyTheme_(this.theme_, false);
  }

  private applyTheme_(theme: string, persist = true) {
    this.theme_ = theme;
    document.documentElement.dataset['dvxTheme'] = theme;
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Keep the selected theme for the current tab even when storage is blocked.
      }
    }
  }

  protected onThemeToggle_() {
    this.applyTheme_(this.theme_ === 'dark' ? 'light' : 'dark');
  }

  protected onEditToggle_() {
    this.editing_ = !this.editing_;
  }

  protected onAddShortcut_() {
    if (this.shortcuts_.length >= 24) {
      this.errorMessage_ = 'Você pode salvar até 24 atalhos.';
      this.showAddForm_ = true;
      return;
    }
    this.newTitle_ = '';
    this.newUrl_ = '';
    this.errorMessage_ = '';
    this.showAddForm_ = true;
  }

  protected onTitleInput_(event: Event) {
    this.newTitle_ = (event.currentTarget as HTMLInputElement).value;
  }

  protected onUrlInput_(event: Event) {
    this.newUrl_ = (event.currentTarget as HTMLInputElement).value;
  }

  protected onAddSubmit_(event: Event) {
    event.preventDefault();
    if (this.shortcuts_.length >= 24) {
      this.errorMessage_ = 'Você pode salvar até 24 atalhos.';
      return;
    }
    const title = this.newTitle_.trim();
    if (!title) {
      this.errorMessage_ = 'Digite um nome para o atalho.';
      return;
    }
    let url: URL;
    try {
      url = new URL(this.newUrl_.trim());
    } catch {
      this.errorMessage_ = 'Digite um endereço válido, como https://exemplo.com.';
      return;
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      this.errorMessage_ = 'Por segurança, use um endereço HTTP ou HTTPS.';
      return;
    }
    const shortcut: DvxShortcut = {
      id: 'custom-' + Date.now().toString(),
      title: title.slice(0, 28).toUpperCase(),
      description: url.hostname,
      url: url.href,
      icon: '🌐',
    };
    this.shortcuts_ = [...this.shortcuts_, shortcut];
    this.saveShortcuts_();
    this.showAddForm_ = false;
    this.newTitle_ = '';
    this.newUrl_ = '';
    this.errorMessage_ = '';
  }

  protected onCancelAdd_() {
    this.showAddForm_ = false;
    this.errorMessage_ = '';
  }

  protected onMoveShortcut_(event: Event) {
    const button = event.currentTarget as HTMLButtonElement;
    const id = button.dataset['id'];
    const direction = button.dataset['direction'];
    if (!id || (direction !== 'up' && direction !== 'down')) {
      return;
    }
    const index = this.shortcuts_.findIndex(item => item.id === id);
    const nextIndex = index + (direction === 'up' ? -1 : 1);
    if (index < 0 || nextIndex < 0 || nextIndex >= this.shortcuts_.length) {
      return;
    }
    const next = [...this.shortcuts_];
    [next[index], next[nextIndex]] = [next[nextIndex]!, next[index]!];
    this.shortcuts_ = next;
    this.saveShortcuts_();
  }

  protected onRemoveShortcut_(event: Event) {
    const id = (event.currentTarget as HTMLButtonElement).dataset['id'];
    if (!id) {
      return;
    }
    this.shortcuts_ = this.shortcuts_.filter(item => item.id !== id);
    this.saveShortcuts_();
  }

  protected onResetShortcuts_() {
    this.shortcuts_ = DEFAULT_SHORTCUTS.map(item => ({...item}));
    this.saveShortcuts_();
    this.editing_ = false;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dvx-dashboard': DvxDashboardElement;
  }
}

customElements.define(DvxDashboardElement.is, DvxDashboardElement);
