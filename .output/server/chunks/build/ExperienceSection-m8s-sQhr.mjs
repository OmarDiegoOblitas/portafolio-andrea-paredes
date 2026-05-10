import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { defineComponent, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "ExperienceSection",
  __ssrInlineRender: true,
  setup(__props) {
    const { experiences } = usePortfolioData();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "experiencia",
        class: "section"
      }, _attrs))}><div class="container container--lg">`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Trayectoria",
        title: "Experiencia profesional y academica"
      }, null, _parent));
      _push(`<div class="stack" style="${ssrRenderStyle({ "--stack-gap": "var(--space-md)" })}"><!--[-->`);
      ssrRenderList(unref(experiences), (experience) => {
        _push(ssrRenderComponent(_component_AppCard, {
          key: experience.id
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p class="mono"${_scopeId}>${ssrInterpolate(experience.startDate)} - ${ssrInterpolate(experience.endDate ?? "Actualidad")}</p><h3${_scopeId}>${ssrInterpolate(experience.role)}</h3><p${_scopeId}>${ssrInterpolate(experience.organization)} · ${ssrInterpolate(experience.location)}</p><p${_scopeId}>${ssrInterpolate(experience.description)}</p><ul role="list" class="stack" style="${ssrRenderStyle({ "--stack-gap": "var(--space-xs)" })}"${_scopeId}><!--[-->`);
              ssrRenderList(experience.highlights, (highlight) => {
                _push2(`<li${_scopeId}>• ${ssrInterpolate(highlight)}</li>`);
              });
              _push2(`<!--]--></ul>`);
            } else {
              return [
                createVNode("p", { class: "mono" }, toDisplayString(experience.startDate) + " - " + toDisplayString(experience.endDate ?? "Actualidad"), 1),
                createVNode("h3", null, toDisplayString(experience.role), 1),
                createVNode("p", null, toDisplayString(experience.organization) + " · " + toDisplayString(experience.location), 1),
                createVNode("p", null, toDisplayString(experience.description), 1),
                createVNode("ul", {
                  role: "list",
                  class: "stack",
                  style: { "--stack-gap": "var(--space-xs)" }
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(experience.highlights, (highlight) => {
                    return openBlock(), createBlock("li", { key: highlight }, "• " + toDisplayString(highlight), 1);
                  }), 128))
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/ExperienceSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ExperienceSection = Object.assign(_sfc_main, { __name: "ExperienceSection" });

export { ExperienceSection as default };
//# sourceMappingURL=ExperienceSection-m8s-sQhr.mjs.map
