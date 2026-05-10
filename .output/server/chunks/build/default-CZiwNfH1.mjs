import { _ as __nuxt_component_0$1 } from './nuxt-link-DT6wHMaL.mjs';
import { mergeProps, defineComponent, ref, withCtx, createTextVNode, unref, watchEffect, computed, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderTeleport, ssrRenderClass } from 'vue/server-renderer';
import { Sun, Moon, Menu, X } from 'lucide-vue-next';
import { _ as _export_sfc, e as useColorMode, f as usePreferredDark, d as useSwipe } from './server.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'vue-router';
import 'perfect-debounce';
import '@vue/shared';
import '@unhead/schema-org/vue';
import 'framesync';
import 'popmotion';
import 'style-value-types';

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "TheMobileMenu",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean },
    items: {}
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const panelRef = ref(null);
    useSwipe(panelRef, {
      onSwipeEnd(_, direction) {
        if (direction === "right") {
          emit("close");
        }
      }
    });
    watch(
      () => props.open,
      (isOpen) => {
        return;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="${ssrRenderClass([{ "mobile-menu--open": __props.open }, "mobile-menu"])}" data-v-7556f054><aside class="mobile-menu__panel" aria-label="Menu movil" data-v-7556f054><button class="mobile-menu__close touch-target focus-ring" type="button" aria-label="Cerrar menu" data-v-7556f054>`);
        _push2(ssrRenderComponent(unref(X), { size: 20 }, null, _parent));
        _push2(`</button><nav class="mobile-menu__nav" aria-label="Navegacion movil" data-v-7556f054><!--[-->`);
        ssrRenderList(__props.items, (item) => {
          _push2(`<a${ssrRenderAttr("href", item.to)} class="mobile-menu__link focus-ring" data-v-7556f054>${ssrInterpolate(item.label)}</a>`);
        });
        _push2(`<!--]--></nav></aside></div>`);
      }, "body", false, _parent);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/TheMobileMenu.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1$1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-7556f054"]]), { __name: "TheMobileMenu" });
const useTheme = () => {
  const preferredDark = usePreferredDark();
  const colorMode = useColorMode({
    attribute: "data-theme",
    storageKey: "portfolio-bioquimico-theme",
    initialValue: preferredDark.value ? "dark" : "light",
    modes: {
      dark: "dark",
      light: "light"
    }
  });
  watchEffect(() => {
  });
  const theme = computed({
    get: () => colorMode.value === "dark" ? "dark" : "light",
    set: (value) => {
      colorMode.value = value;
    }
  });
  const isDark = computed(() => theme.value === "dark");
  const toggleTheme = () => {
    theme.value = isDark.value ? "light" : "dark";
  };
  return {
    theme,
    isDark,
    toggleTheme
  };
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "TheHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const isMenuOpen = ref(false);
    const { isDark } = useTheme();
    const navItems = [
      { label: "Inicio", to: "#inicio" },
      { label: "Sobre mi", to: "#sobre-mi" },
      { label: "Habilidades", to: "#habilidades" },
      { label: "Proyectos", to: "#proyectos" },
      { label: "Publicaciones", to: "#publicaciones" },
      { label: "Contacto", to: "#contacto" }
    ];
    const closeMenu = () => {
      isMenuOpen.value = false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_TheMobileMenu = __nuxt_component_1$1;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "header" }, _attrs))} data-v-e9d7b422><div class="container header__inner" data-v-e9d7b422>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "header__brand focus-ring touch-target"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`BioQ.Engineering`);
          } else {
            return [
              createTextVNode("BioQ.Engineering")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="header__nav" aria-label="Navegacion principal" data-v-e9d7b422><!--[-->`);
      ssrRenderList(navItems, (item) => {
        _push(`<a${ssrRenderAttr("href", item.to)} class="header__link focus-ring" data-v-e9d7b422>${ssrInterpolate(item.label)}</a>`);
      });
      _push(`<!--]--></nav><div class="header__actions" data-v-e9d7b422><button class="icon-btn focus-ring touch-target" type="button"${ssrRenderAttr("aria-label", unref(isDark) ? "Activar tema claro" : "Activar tema oscuro")} data-v-e9d7b422>`);
      if (unref(isDark)) {
        _push(ssrRenderComponent(unref(Sun), { size: 18 }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Moon), { size: 18 }, null, _parent));
      }
      _push(`</button><button class="icon-btn icon-btn--menu focus-ring touch-target" type="button" aria-label="Abrir menu" data-v-e9d7b422>`);
      _push(ssrRenderComponent(unref(Menu), { size: 20 }, null, _parent));
      _push(`</button></div></div>`);
      _push(ssrRenderComponent(_component_TheMobileMenu, {
        open: unref(isMenuOpen),
        items: navItems,
        onClose: closeMenu
      }, null, _parent));
      _push(`</header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/TheHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-e9d7b422"]]), { __name: "TheHeader" });
const _sfc_main$1 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  _push(`<footer${ssrRenderAttrs(mergeProps({ class: "footer" }, _attrs))} data-v-2e4a70e1><div class="container footer__inner" data-v-2e4a70e1><p class="mono" data-v-2e4a70e1>Laboratorio + Datos + Ingenieria</p><p data-v-2e4a70e1>© ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} Portfolio Bioquimico. Construido con Nuxt 4.</p></div></footer>`);
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/TheFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1], ["__scopeId", "data-v-2e4a70e1"]]), { __name: "TheFooter" });
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_TheHeader = __nuxt_component_0;
  const _component_TheFooter = __nuxt_component_1;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "site-shell" }, _attrs))} data-v-6eeedb0c>`);
  _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
  _push(`<main data-v-6eeedb0c>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-6eeedb0c"]]);

export { _default as default };
//# sourceMappingURL=default-CZiwNfH1.mjs.map
