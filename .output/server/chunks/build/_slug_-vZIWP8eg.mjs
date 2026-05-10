import { _ as __nuxt_component_2 } from './AppButton-CrT8kFGz.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { _ as __nuxt_component_2$1 } from './AppBadge-D8ompC-A.mjs';
import { defineComponent, computed, mergeProps, withCtx, createTextVNode, unref, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { a as useRoute, c as createError, b as useSeoMeta } from './server.mjs';
import { u as usePortfolioData } from './usePortfolioData-BJkfaKWz.mjs';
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
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const { projectBySlug } = usePortfolioData();
    const project = computed(() => projectBySlug(String(route.params.slug)));
    if (!project.value) {
      throw createError({ statusCode: 404, statusMessage: "Proyecto no encontrado" });
    }
    useSeoMeta({
      title: `${project.value.title} | Proyecto`,
      description: project.value.description
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppButton = __nuxt_component_2;
      const _component_AppCard = __nuxt_component_1;
      const _component_AppBadge = __nuxt_component_2$1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))}><div class="container container--lg">`);
      _push(ssrRenderComponent(_component_AppButton, {
        to: "/projects",
        variant: "ghost"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`← Volver a proyectos`);
          } else {
            return [
              createTextVNode("← Volver a proyectos")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AppCard, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AppBadge, {
              tone: unref(project)?.featured ? "accent" : "neutral"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(project)?.status)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(project)?.status), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<h1${_scopeId}>${ssrInterpolate(unref(project)?.title)}</h1><p${_scopeId}>${ssrInterpolate(unref(project)?.longDescription ?? unref(project)?.description)}</p><div class="cluster"${_scopeId}><!--[-->`);
            ssrRenderList(unref(project)?.tags, (tag) => {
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
            _push2(`<!--]--></div><div class="cluster"${_scopeId}>`);
            if (unref(project)?.links.github) {
              _push2(ssrRenderComponent(_component_AppButton, {
                href: unref(project).links.github,
                variant: "secondary",
                external: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`GitHub`);
                  } else {
                    return [
                      createTextVNode("GitHub")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(project)?.links.paper) {
              _push2(ssrRenderComponent(_component_AppButton, {
                href: unref(project).links.paper,
                variant: "secondary",
                external: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Paper`);
                  } else {
                    return [
                      createTextVNode("Paper")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(project)?.links.demo) {
              _push2(ssrRenderComponent(_component_AppButton, {
                href: unref(project).links.demo,
                variant: "secondary",
                external: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Demo`);
                  } else {
                    return [
                      createTextVNode("Demo")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode(_component_AppBadge, {
                tone: unref(project)?.featured ? "accent" : "neutral"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(project)?.status), 1)
                ]),
                _: 1
              }, 8, ["tone"]),
              createVNode("h1", null, toDisplayString(unref(project)?.title), 1),
              createVNode("p", null, toDisplayString(unref(project)?.longDescription ?? unref(project)?.description), 1),
              createVNode("div", { class: "cluster" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(project)?.tags, (tag) => {
                  return openBlock(), createBlock(_component_AppBadge, { key: tag }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(tag), 1)
                    ]),
                    _: 2
                  }, 1024);
                }), 128))
              ]),
              createVNode("div", { class: "cluster" }, [
                unref(project)?.links.github ? (openBlock(), createBlock(_component_AppButton, {
                  key: 0,
                  href: unref(project).links.github,
                  variant: "secondary",
                  external: ""
                }, {
                  default: withCtx(() => [
                    createTextVNode("GitHub")
                  ]),
                  _: 1
                }, 8, ["href"])) : createCommentVNode("", true),
                unref(project)?.links.paper ? (openBlock(), createBlock(_component_AppButton, {
                  key: 1,
                  href: unref(project).links.paper,
                  variant: "secondary",
                  external: ""
                }, {
                  default: withCtx(() => [
                    createTextVNode("Paper")
                  ]),
                  _: 1
                }, 8, ["href"])) : createCommentVNode("", true),
                unref(project)?.links.demo ? (openBlock(), createBlock(_component_AppButton, {
                  key: 2,
                  href: unref(project).links.demo,
                  variant: "secondary",
                  external: ""
                }, {
                  default: withCtx(() => [
                    createTextVNode("Demo")
                  ]),
                  _: 1
                }, 8, ["href"])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-vZIWP8eg.mjs.map
