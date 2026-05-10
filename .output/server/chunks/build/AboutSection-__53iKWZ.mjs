import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
import { FlaskConical, MapPin, Mail } from 'lucide-vue-next';
import { u as usePortfolioData } from './usePortfolioData-BJkfaKWz.mjs';
import './server.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AboutSection",
  __ssrInlineRender: true,
  setup(__props) {
    const { profile } = usePortfolioData();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "sobre-mi",
        class: "section section--alt"
      }, _attrs))}><div class="container">`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Perfil",
        title: "Ciencia aplicada con enfoque de impacto",
        subtitle: "Conecto laboratorio, modelado y producto para resolver retos reales en salud, alimentos y biotecnologia."
      }, null, _parent));
      _push(`<div class="auto-grid" style="${ssrRenderStyle({ "--grid-min": "260px" })}">`);
      _push(ssrRenderComponent(_component_AppCard, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(FlaskConical), { size: 20 }, null, _parent2, _scopeId));
            _push2(`<h3${_scopeId}>Especialidad</h3><p${_scopeId}>Analitica instrumental, control de calidad y escalado de procesos bioquimicos.</p>`);
          } else {
            return [
              createVNode(unref(FlaskConical), { size: 20 }),
              createVNode("h3", null, "Especialidad"),
              createVNode("p", null, "Analitica instrumental, control de calidad y escalado de procesos bioquimicos.")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AppCard, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(MapPin), { size: 20 }, null, _parent2, _scopeId));
            _push2(`<h3${_scopeId}>Ubicacion</h3><p${_scopeId}>${ssrInterpolate(unref(profile).location)}</p>`);
          } else {
            return [
              createVNode(unref(MapPin), { size: 20 }),
              createVNode("h3", null, "Ubicacion"),
              createVNode("p", null, toDisplayString(unref(profile).location), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AppCard, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Mail), { size: 20 }, null, _parent2, _scopeId));
            _push2(`<h3${_scopeId}>Contacto</h3><p${_scopeId}>${ssrInterpolate(unref(profile).email)}</p>`);
          } else {
            return [
              createVNode(unref(Mail), { size: 20 }),
              createVNode("h3", null, "Contacto"),
              createVNode("p", null, toDisplayString(unref(profile).email), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/AboutSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AboutSection = Object.assign(_sfc_main, { __name: "AboutSection" });

export { AboutSection as default };
//# sourceMappingURL=AboutSection-__53iKWZ.mjs.map
