import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { defineComponent, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as usePortfolioData } from './usePortfolioData-BJkfaKWz.mjs';
import { b as useSeoMeta } from './server.mjs';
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
  __name: "publications",
  __ssrInlineRender: true,
  setup(__props) {
    const { publications } = usePortfolioData();
    useSeoMeta({
      title: "Publicaciones | Portfolio Bioquimico",
      description: "Listado de articulos, tesis y posters cientificos."
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))}><div class="container container--lg">`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Ciencia",
        title: "Publicaciones"
      }, null, _parent));
      _push(`<div class="stack" style="${ssrRenderStyle({ "--stack-gap": "var(--space-md)" })}"><!--[-->`);
      ssrRenderList(unref(publications), (publication) => {
        _push(ssrRenderComponent(_component_AppCard, {
          key: publication.id
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<h2${_scopeId}>${ssrInterpolate(publication.title)}</h2><p${_scopeId}>${ssrInterpolate(publication.authors.join(", "))}</p><p${_scopeId}>${ssrInterpolate(publication.journal)} · ${ssrInterpolate(publication.year)}</p>`);
              if (publication.doi) {
                _push2(`<p class="mono"${_scopeId}>DOI: ${ssrInterpolate(publication.doi)}</p>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode("h2", null, toDisplayString(publication.title), 1),
                createVNode("p", null, toDisplayString(publication.authors.join(", ")), 1),
                createVNode("p", null, toDisplayString(publication.journal) + " · " + toDisplayString(publication.year), 1),
                publication.doi ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "mono"
                }, "DOI: " + toDisplayString(publication.doi), 1)) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/publications.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=publications-CCIw0ScU.mjs.map
