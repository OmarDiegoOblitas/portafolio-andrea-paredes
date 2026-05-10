import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { _ as __nuxt_component_2 } from './AppBadge-D8ompC-A.mjs';
import { _ as __nuxt_component_2$1 } from './AppButton-CrT8kFGz.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as usePortfolioData } from './usePortfolioData-BJkfaKWz.mjs';
import { b as useSeoMeta } from './server.mjs';
import './nuxt-link-DT6wHMaL.mjs';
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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { projects } = usePortfolioData();
    useSeoMeta({
      title: "Proyectos | Portfolio Bioquimico",
      description: "Catalogo de proyectos de ingenieria bioquimica en investigacion, industria y academia."
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      const _component_AppBadge = __nuxt_component_2;
      const _component_AppButton = __nuxt_component_2$1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))}><div class="container">`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Archivo",
        title: "Todos los proyectos"
      }, null, _parent));
      _push(`<div class="auto-grid"><!--[-->`);
      ssrRenderList(unref(projects), (project) => {
        _push(ssrRenderComponent(_component_AppCard, {
          key: project.id
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AppBadge, {
                tone: project.featured ? "accent" : "neutral"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(project.status)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(project.status), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<h3${_scopeId}>${ssrInterpolate(project.title)}</h3><p${_scopeId}>${ssrInterpolate(project.description)}</p><div class="cluster"${_scopeId}><!--[-->`);
              ssrRenderList(project.tags, (tag) => {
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
              _push2(ssrRenderComponent(_component_AppButton, {
                to: `/projects/${project.slug}`,
                variant: "secondary"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Detalle`);
                  } else {
                    return [
                      createTextVNode("Detalle")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AppBadge, {
                  tone: project.featured ? "accent" : "neutral"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(project.status), 1)
                  ]),
                  _: 2
                }, 1032, ["tone"]),
                createVNode("h3", null, toDisplayString(project.title), 1),
                createVNode("p", null, toDisplayString(project.description), 1),
                createVNode("div", { class: "cluster" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(project.tags, (tag) => {
                    return openBlock(), createBlock(_component_AppBadge, { key: tag }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(tag), 1)
                      ]),
                      _: 2
                    }, 1024);
                  }), 128))
                ]),
                createVNode(_component_AppButton, {
                  to: `/projects/${project.slug}`,
                  variant: "secondary"
                }, {
                  default: withCtx(() => [
                    createTextVNode("Detalle")
                  ]),
                  _: 1
                }, 8, ["to"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-B1KZmuhU.mjs.map
