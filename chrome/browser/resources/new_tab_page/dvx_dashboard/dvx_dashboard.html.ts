// Copyright 2026 The DVX Browser Authors
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {html} from 'chrome://resources/lit/v3_0/lit.rollup.js';

import type {DvxDashboardElement} from './dvx_dashboard.js';

export function getHtml(this: DvxDashboardElement) {
  return html`
    <section class="welcome" aria-label="Painel DVX">
      <div class="welcome-copy">
        <span class="eyebrow">DVX BROWSER</span>
        <h1>Olá! O que vamos abrir hoje?</h1>
        <p>Seus jogos, ferramentas e páginas favoritas em um só lugar.</p>
      </div>
      <div class="clock" aria-label="Relógio">
        <strong>${this.time_}</strong>
        <span>${this.date_}</span>
      </div>
    </section>
    <section class="launch-section" aria-label="Seus atalhos">
      <div class="section-heading">
        <div>
          <h2>Acesso rápido</h2>
          <p>Seus jogos, ferramentas e páginas favoritas.</p>
        </div>
        <div class="actions">
          <button class="secondary" type="button" @click="${this.onThemeToggle_}"
              aria-label="Alternar tema claro e escuro">
            ${this.theme_ === 'dark' ? '☀ Tema claro' : '☾ Tema escuro'}
          </button>
          <button class="secondary" type="button" @click="${this.onEditToggle_}">
            ${this.editing_ ? 'Concluir' : 'Editar atalhos'}
          </button>
          <button class="primary" type="button" @click="${this.onAddShortcut_}">
            + Adicionar
          </button>
        </div>
      </div>
      ${this.errorMessage_ && !this.showAddForm_ ? html`
        <p class="form-error" role="alert" aria-live="polite">
          ${this.errorMessage_}
        </p>
      ` : ''}
      ${this.showAddForm_ ? html`
        <form class="add-form" @submit="${this.onAddSubmit_}">
          <label>Nome do atalho
            <input type="text" maxlength="28" required
                .value="${this.newTitle_}" @input="${this.onTitleInput_}"
                placeholder="Meu site" />
          </label>
          <label>Endereço do site
            <input type="url" required
                .value="${this.newUrl_}" @input="${this.onUrlInput_}"
                placeholder="https://exemplo.com" />
          </label>
          <div class="form-actions">
            <button class="primary" type="submit">Salvar atalho</button>
            <button class="secondary" type="button" @click="${this.onCancelAdd_}">Cancelar</button>
          </div>
          ${this.errorMessage_ ? html`
            <p class="form-error" role="alert" aria-live="polite">
              ${this.errorMessage_}
            </p>
          ` : ''}
        </form>
      ` : ''}
      <div class="shortcut-grid">
        ${this.shortcuts_.map(shortcut => html`
          <div class="shortcut-card">
            <a class="shortcut-link" href="${shortcut.url}"
                aria-label="${shortcut.title}: ${shortcut.description}">
              <span class="shortcut-icon" aria-hidden="true">${shortcut.icon}</span>
              <span class="shortcut-title">${shortcut.title}</span>
              <span class="shortcut-description">${shortcut.description}</span>
            </a>
            ${this.editing_ ? html`
              <div class="shortcut-controls" aria-label="Organizar ${shortcut.title}">
                <button class="move" type="button" data-id="${shortcut.id}"
                    data-direction="up" aria-label="Mover ${shortcut.title} para cima"
                    @click="${this.onMoveShortcut_}">↑</button>
                <button class="move" type="button" data-id="${shortcut.id}"
                    data-direction="down" aria-label="Mover ${shortcut.title} para baixo"
                    @click="${this.onMoveShortcut_}">↓</button>
                <button class="remove" type="button" data-id="${shortcut.id}"
                    aria-label="Remover ${shortcut.title}" @click="${this.onRemoveShortcut_}">×</button>
              </div>
            ` : ''}
          </div>
        `)}
        <button class="add-card" type="button" @click="${this.onAddShortcut_}">
          <span aria-hidden="true">＋</span>
          <strong>Adicionar site</strong>
          <small>Crie seu próprio atalho</small>
        </button>
      </div>
      ${this.editing_ ? html`
        <div class="edit-footer">
          <span>Arrumando a casa? Você pode remover atalhos desta tela.</span>
          <button class="text-button" type="button" @click="${this.onResetShortcuts_}">
            Restaurar atalhos padrão
          </button>
        </div>
      ` : ''}
    </section>
    <footer class="dashboard-footer">
      <span>DVX Browser</span>
      <span>Azul, branco e foco no que importa.</span>
    </footer>
  `;
}
