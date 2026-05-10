import { defineComponent, mergeProps, withCtx, unref, createTextVNode, createVNode, toDisplayString, watch, computed, ref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderStyle, ssrRenderSlot, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _export_sfc, h as useIntersectionObserver, g as useMediaQuery } from './server.mjs';
import { _ as __nuxt_component_2$1 } from './AppButton-CrT8kFGz.mjs';
import { ArrowRight } from 'lucide-vue-next';
import { u as usePortfolioData } from './usePortfolioData-BJkfaKWz.mjs';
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
import './nuxt-link-DT6wHMaL.mjs';

const _sfc_main$4 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "molecule-grid",
    "aria-hidden": "true"
  }, _attrs))} data-v-2d95e53f></div>`);
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/decorative/MoleculeGrid.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-2d95e53f"]]), { __name: "MoleculeGrid" });
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ParticleField",
  __ssrInlineRender: true,
  setup(__props) {
    const particles = Array.from({ length: 18 }, (_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 1600}ms`
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "particle-field",
        "aria-hidden": "true"
      }, _attrs))} data-v-c390c07b><!--[-->`);
      ssrRenderList(unref(particles), (particle) => {
        _push(`<span class="particle" style="${ssrRenderStyle({ left: particle.left, top: particle.top, animationDelay: particle.delay })}" data-v-c390c07b></span>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/decorative/ParticleField.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-c390c07b"]]), { __name: "ParticleField" });
const usePortfolioReducedMotion = () => {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return {
    prefersReducedMotion
  };
};
const useScrollReveal = (options = {}) => {
  const { threshold = 0.2, rootMargin = "0px", once = true } = options;
  const elementRef = ref(null);
  const isVisible = ref(false);
  const { prefersReducedMotion } = usePortfolioReducedMotion();
  const { stop } = useIntersectionObserver(
    elementRef,
    ([entry]) => {
      if (!entry) return;
      if (prefersReducedMotion.value) {
        isVisible.value = true;
        if (once) {
          stop();
        }
        return;
      }
      if (entry.isIntersecting) {
        isVisible.value = true;
        if (elementRef.value) {
          elementRef.value.classList.add("is-visible");
        }
        if (once) {
          stop();
        }
      } else if (!once) {
        isVisible.value = false;
        elementRef.value?.classList.remove("is-visible");
      }
    },
    {
      threshold,
      rootMargin
    }
  );
  watch(
    prefersReducedMotion,
    (reduced) => {
      if (reduced) {
        isVisible.value = true;
      }
    },
    { immediate: true }
  );
  return {
    elementRef,
    isVisible
  };
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppReveal",
  __ssrInlineRender: true,
  props: {
    threshold: { default: 0.2 },
    rootMargin: { default: "0px 0px -10% 0px" },
    once: { type: Boolean, default: true },
    delay: { default: 0 }
  },
  setup(__props) {
    const props = __props;
    const { elementRef, isVisible } = useScrollReveal({
      threshold: props.threshold,
      rootMargin: props.rootMargin,
      once: props.once
    });
    const { prefersReducedMotion } = usePortfolioReducedMotion();
    const playReveal = () => {
      if (!elementRef.value || prefersReducedMotion.value) return;
      elementRef.value.animate(
        [
          { opacity: 0, transform: "translateY(20px)" },
          { opacity: 1, transform: "translateY(0px)" }
        ],
        {
          duration: 700,
          delay: props.delay,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "both"
        }
      );
    };
    watch(isVisible, (visible) => {
      if (visible) {
        playReveal();
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "elementRef",
        ref: elementRef,
        class: ["app-reveal", { "is-visible": unref(isVisible) }]
      }, _attrs))} data-v-aed984b1>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/AppReveal.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-aed984b1"]]), { __name: "AppReveal" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DnaHelix",
  __ssrInlineRender: true,
  setup(__props) {
    const { prefersReducedMotion } = usePortfolioReducedMotion();
    const strandStyle = computed(() => {
      if (prefersReducedMotion.value) {
        return {};
      }
      return {
        animation: "dna-rotate 10s linear infinite"
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "dna-wrap",
        "aria-hidden": "true"
      }, _attrs))} data-v-873101c1><svg viewBox="0 0 320 320" class="dna" style="${ssrRenderStyle(unref(strandStyle))}" role="presentation" data-v-873101c1><defs data-v-873101c1><linearGradient id="dnaA" x1="0" y1="0" x2="1" y2="1" data-v-873101c1><stop offset="0%" stop-color="var(--clr-primary-500)" data-v-873101c1></stop><stop offset="100%" stop-color="var(--clr-accent-400)" data-v-873101c1></stop></linearGradient></defs><g fill="none" stroke="url(#dnaA)" stroke-width="4" data-v-873101c1><path d="M80 30 C 180 70 140 130 240 170 C 140 210 180 270 80 290" data-v-873101c1></path><path d="M240 30 C 140 70 180 130 80 170 C 180 210 140 270 240 290" data-v-873101c1></path></g><g stroke="var(--clr-primary-300)" stroke-width="2" opacity="0.8" data-v-873101c1><!--[-->`);
      ssrRenderList(12, (index) => {
        _push(`<line x1="96"${ssrRenderAttr("y1", index * 22)} x2="224"${ssrRenderAttr("y2", index * 22)} data-v-873101c1></line>`);
      });
      _push(`<!--]--></g></svg></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/decorative/DnaHelix.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_4 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-873101c1"]]), { __name: "DnaHelix" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "HeroSection",
  __ssrInlineRender: true,
  setup(__props) {
    const { profile } = usePortfolioData();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculeGrid = __nuxt_component_0;
      const _component_ParticleField = __nuxt_component_1;
      const _component_AppReveal = __nuxt_component_2;
      const _component_AppButton = __nuxt_component_2$1;
      const _component_DnaHelix = __nuxt_component_4;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "inicio",
        class: "hero section"
      }, _attrs))} data-v-952a2e58>`);
      _push(ssrRenderComponent(_component_MoleculeGrid, null, null, _parent));
      _push(ssrRenderComponent(_component_ParticleField, null, null, _parent));
      _push(`<div class="container hero__inner" data-v-952a2e58>`);
      _push(ssrRenderComponent(_component_AppReveal, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="hero__content stack" data-v-952a2e58${_scopeId}><p class="mono hero__eyebrow" data-v-952a2e58${_scopeId}>Ingenieria bioquimica aplicada</p><h1 data-v-952a2e58${_scopeId}>${ssrInterpolate(unref(profile).name)} <span class="text-gradient" data-v-952a2e58${_scopeId}>${ssrInterpolate(unref(profile).title)}</span></h1><p class="hero__subtitle" data-v-952a2e58${_scopeId}>${ssrInterpolate(unref(profile).subtitle)}</p><p data-v-952a2e58${_scopeId}>${ssrInterpolate(unref(profile).bio)}</p><div class="hero__actions" data-v-952a2e58${_scopeId}>`);
            _push2(ssrRenderComponent(_component_AppButton, {
              href: "#proyectos",
              block: ""
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Ver proyectos `);
                  _push3(ssrRenderComponent(unref(ArrowRight), { size: 16 }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createTextVNode("Ver proyectos "),
                    createVNode(unref(ArrowRight), { size: 16 })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_AppButton, {
              href: unref(profile).cvUrl,
              variant: "secondary",
              block: "",
              external: ""
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Descargar CV`);
                } else {
                  return [
                    createTextVNode("Descargar CV")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "hero__content stack" }, [
                createVNode("p", { class: "mono hero__eyebrow" }, "Ingenieria bioquimica aplicada"),
                createVNode("h1", null, [
                  createTextVNode(toDisplayString(unref(profile).name) + " ", 1),
                  createVNode("span", { class: "text-gradient" }, toDisplayString(unref(profile).title), 1)
                ]),
                createVNode("p", { class: "hero__subtitle" }, toDisplayString(unref(profile).subtitle), 1),
                createVNode("p", null, toDisplayString(unref(profile).bio), 1),
                createVNode("div", { class: "hero__actions" }, [
                  createVNode(_component_AppButton, {
                    href: "#proyectos",
                    block: ""
                  }, {
                    default: withCtx(() => [
                      createTextVNode("Ver proyectos "),
                      createVNode(unref(ArrowRight), { size: 16 })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_AppButton, {
                    href: unref(profile).cvUrl,
                    variant: "secondary",
                    block: "",
                    external: ""
                  }, {
                    default: withCtx(() => [
                      createTextVNode("Descargar CV")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AppReveal, { delay: 180 }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_DnaHelix, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_DnaHelix)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/HeroSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const HeroSection = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-952a2e58"]]), { __name: "HeroSection" });

export { HeroSection as default };
//# sourceMappingURL=HeroSection-CUEPOe3F.mjs.map
