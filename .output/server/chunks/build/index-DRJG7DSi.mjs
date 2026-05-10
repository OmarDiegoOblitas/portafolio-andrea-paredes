import { defineComponent, defineAsyncComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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

const __nuxt_component_0_lazy = defineAsyncComponent(() => import('./HeroSection-CUEPOe3F.mjs').then((c) => c.default || c));
const __nuxt_component_1_lazy = defineAsyncComponent(() => import('./AboutSection-__53iKWZ.mjs').then((c) => c.default || c));
const __nuxt_component_2_lazy = defineAsyncComponent(() => import('./SkillsSection-B1hb7bb8.mjs').then((c) => c.default || c));
const __nuxt_component_3_lazy = defineAsyncComponent(() => import('./ProjectsSection-CGKyMMve.mjs').then((c) => c.default || c));
const __nuxt_component_4_lazy = defineAsyncComponent(() => import('./ExperienceSection-m8s-sQhr.mjs').then((c) => c.default || c));
const __nuxt_component_5_lazy = defineAsyncComponent(() => import('./PublicationsSection-DDR0tcjV.mjs').then((c) => c.default || c));
const __nuxt_component_6_lazy = defineAsyncComponent(() => import('./ContactSection-BB8zEy2k.mjs').then((c) => c.default || c));
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({
      title: "Portfolio Bioquimico | Ingenieria y Ciencia Aplicada",
      description: "Portfolio profesional de ingenieria bioquimica con proyectos en analitica, bioprocesos, bioinformatica e investigacion aplicada.",
      ogTitle: "Portfolio Profesional Bioquimico",
      ogDescription: "Ingenieria bioquimica con enfoque en investigacion, procesos industriales y soluciones cientificas escalables."
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LazyHeroSection = __nuxt_component_0_lazy;
      const _component_LazyAboutSection = __nuxt_component_1_lazy;
      const _component_LazySkillsSection = __nuxt_component_2_lazy;
      const _component_LazyProjectsSection = __nuxt_component_3_lazy;
      const _component_LazyExperienceSection = __nuxt_component_4_lazy;
      const _component_LazyPublicationsSection = __nuxt_component_5_lazy;
      const _component_LazyContactSection = __nuxt_component_6_lazy;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_LazyHeroSection, null, null, _parent));
      _push(ssrRenderComponent(_component_LazyAboutSection, null, null, _parent));
      _push(ssrRenderComponent(_component_LazySkillsSection, null, null, _parent));
      _push(ssrRenderComponent(_component_LazyProjectsSection, null, null, _parent));
      _push(ssrRenderComponent(_component_LazyExperienceSection, null, null, _parent));
      _push(ssrRenderComponent(_component_LazyPublicationsSection, null, null, _parent));
      _push(ssrRenderComponent(_component_LazyContactSection, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DRJG7DSi.mjs.map
