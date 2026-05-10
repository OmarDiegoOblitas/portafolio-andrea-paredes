import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { _ as __nuxt_component_2 } from './AppBadge-D8ompC-A.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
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
  __name: "PublicationsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const { publications } = usePortfolioData();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      const _component_AppBadge = __nuxt_component_2;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "publicaciones",
        class: "section section--alt"
      }, _attrs))}><div class="container container--lg">`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Produccion",
        title: "Publicaciones y contribuciones"
      }, null, _parent));
      _push(`<div class="stack" style="${ssrRenderStyle({ "--stack-gap": "var(--space-md)" })}"><!--[-->`);
      ssrRenderList(unref(publications), (publication) => {
        _push(ssrRenderComponent(_component_AppCard, {
          key: publication.id
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AppBadge, { tone: "accent" }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(publication.type)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(publication.type), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<h3${_scopeId}>${ssrInterpolate(publication.title)}</h3><p${_scopeId}>${ssrInterpolate(publication.authors.join(", "))}</p><p${_scopeId}>${ssrInterpolate(publication.journal)} · ${ssrInterpolate(publication.year)}</p>`);
              if (publication.doi) {
                _push2(`<p class="mono"${_scopeId}>DOI: ${ssrInterpolate(publication.doi)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="cluster"${_scopeId}><!--[-->`);
              ssrRenderList(publication.tags, (tag) => {
                _push2(ssrRenderComponent(_component_AppBadge, { key: tag }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(tag)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(tag), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              return [
                createVNode(_component_AppBadge, { tone: "accent" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(publication.type), 1)
                  ]),
                  _: 2
                }, 1024),
                createVNode("h3", null, toDisplayString(publication.title), 1),
                createVNode("p", null, toDisplayString(publication.authors.join(", ")), 1),
                createVNode("p", null, toDisplayString(publication.journal) + " · " + toDisplayString(publication.year), 1),
                publication.doi ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "mono"
                }, "DOI: " + toDisplayString(publication.doi), 1)) : createCommentVNode("", true),
                createVNode("div", { class: "cluster" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(publication.tags, (tag) => {
                    return openBlock(), createBlock(_component_AppBadge, { key: tag }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(tag), 1)
                      ]),
                      _: 2
                    }, 1024);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/PublicationsSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PublicationsSection = Object.assign(_sfc_main, { __name: "PublicationsSection" });

export { PublicationsSection as default };
//# sourceMappingURL=PublicationsSection-DDR0tcjV.mjs.map
