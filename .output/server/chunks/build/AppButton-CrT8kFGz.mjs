import { _ as __nuxt_component_0 } from './nuxt-link-DT6wHMaL.mjs';
import { defineComponent, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot, ssrRenderAttrs } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppButton",
  __ssrInlineRender: true,
  props: {
    to: { default: null },
    href: { default: null },
    variant: { default: "primary" },
    block: { type: Boolean, default: false },
    external: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      if (__props.to) {
        _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
          to: __props.to,
          class: ["app-button focus-ring touch-target", [`app-button--${__props.variant}`, { "app-button--block": __props.block }]]
        }, _attrs), {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "default", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
      } else if (__props.href) {
        _push(`<a${ssrRenderAttrs(mergeProps({
          href: __props.href,
          class: ["app-button focus-ring touch-target", [`app-button--${__props.variant}`, { "app-button--block": __props.block }]],
          target: __props.external ? "_blank" : void 0,
          rel: __props.external ? "noopener noreferrer" : void 0
        }, _attrs))} data-v-b8f4bc78>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</a>`);
      } else {
        _push(`<button${ssrRenderAttrs(mergeProps({
          type: "button",
          class: ["app-button focus-ring touch-target", [`app-button--${__props.variant}`, { "app-button--block": __props.block }]]
        }, _attrs))} data-v-b8f4bc78>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</button>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/AppButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-b8f4bc78"]]), { __name: "AppButton" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=AppButton-CrT8kFGz.mjs.map
