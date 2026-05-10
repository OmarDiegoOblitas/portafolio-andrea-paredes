import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { _ as __nuxt_component_2 } from './AppBadge-D8ompC-A.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as usePortfolioData } from './usePortfolioData-BJkfaKWz.mjs';
import { _ as _export_sfc } from './server.mjs';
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
  __name: "SkillsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const { skills } = usePortfolioData();
    const categories = {
      laboratorio: "Laboratorio",
      bioinformatica: "Bioinformatica",
      investigacion: "Investigacion",
      software: "Software",
      idiomas: "Idiomas"
    };
    const groupedSkills = computed(() => {
      return Object.entries(categories).map(([key, label]) => ({
        key,
        label,
        items: skills.value.filter((skill) => skill.category === key)
      }));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      const _component_AppBadge = __nuxt_component_2;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "habilidades",
        class: "section"
      }, _attrs))} data-v-ca6d3a7d><div class="container" data-v-ca6d3a7d>`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Competencias",
        title: "Stack cientifico y tecnico",
        subtitle: "Habilidades organizadas por dominio con enfoque en ejecucion real."
      }, null, _parent));
      _push(`<div class="skills-grid" data-v-ca6d3a7d><!--[-->`);
      ssrRenderList(unref(groupedSkills), (group) => {
        _push(ssrRenderComponent(_component_AppCard, {
          key: group.key,
          class: "skills-card"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<h3 data-v-ca6d3a7d${_scopeId}>${ssrInterpolate(group.label)}</h3><div class="cluster" data-v-ca6d3a7d${_scopeId}><!--[-->`);
              ssrRenderList(group.items, (skill) => {
                _push2(ssrRenderComponent(_component_AppBadge, {
                  key: skill.id,
                  tone: "primary"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(skill.name)} · L${ssrInterpolate(skill.level)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(skill.name) + " · L" + toDisplayString(skill.level), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              return [
                createVNode("h3", null, toDisplayString(group.label), 1),
                createVNode("div", { class: "cluster" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(group.items, (skill) => {
                    return openBlock(), createBlock(_component_AppBadge, {
                      key: skill.id,
                      tone: "primary"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(skill.name) + " · L" + toDisplayString(skill.level), 1)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/SkillsSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SkillsSection = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-ca6d3a7d"]]), { __name: "SkillsSection" });

export { SkillsSection as default };
//# sourceMappingURL=SkillsSection-B1hb7bb8.mjs.map
