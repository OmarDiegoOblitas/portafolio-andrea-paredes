import { _ as __nuxt_component_0 } from './AppSectionTitle-CewdYQV3.mjs';
import { _ as __nuxt_component_1 } from './AppCard-BeFAASnA.mjs';
import { _ as __nuxt_component_2 } from './AppButton-CrT8kFGz.mjs';
import { defineComponent, ref, mergeProps, withCtx, unref, openBlock, createBlock, createTextVNode, createVNode, withModifiers, withDirectives, vModelText, createCommentVNode, toDisplayString, reactive, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { Send } from 'lucide-vue-next';
import { _ as _export_sfc } from './server.mjs';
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

const useContactForm = () => {
  const form = reactive({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const reset = () => {
    form.name = "";
    form.email = "";
    form.subject = "";
    form.message = "";
  };
  return {
    form,
    reset
  };
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ContactSection",
  __ssrInlineRender: true,
  setup(__props) {
    const { form, reset } = useContactForm();
    const pending = ref(false);
    const sent = ref(false);
    const error = ref("");
    const submitForm = async () => {
      pending.value = true;
      sent.value = false;
      error.value = "";
      try {
        await $fetch("/api/contact", {
          method: "POST",
          body: form
        });
        sent.value = true;
        reset();
      } catch (submitError) {
        error.value = submitError instanceof Error ? submitError.message : "No se pudo enviar el mensaje.";
      } finally {
        pending.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSectionTitle = __nuxt_component_0;
      const _component_AppCard = __nuxt_component_1;
      const _component_AppButton = __nuxt_component_2;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "contacto",
        class: "section"
      }, _attrs))} data-v-3f877fa9><div class="container container--md" data-v-3f877fa9>`);
      _push(ssrRenderComponent(_component_AppSectionTitle, {
        eyebrow: "Colaboracion",
        title: "Conversemos sobre tu proyecto"
      }, null, _parent));
      _push(ssrRenderComponent(_component_AppCard, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="contact-form" data-v-3f877fa9${_scopeId}><label data-v-3f877fa9${_scopeId}> Nombre <input${ssrRenderAttr("value", unref(form).name)} required type="text" autocomplete="name" data-v-3f877fa9${_scopeId}></label><label data-v-3f877fa9${_scopeId}> Correo <input${ssrRenderAttr("value", unref(form).email)} required type="email" autocomplete="email" data-v-3f877fa9${_scopeId}></label><label data-v-3f877fa9${_scopeId}> Asunto <input${ssrRenderAttr("value", unref(form).subject)} required type="text" data-v-3f877fa9${_scopeId}></label><label data-v-3f877fa9${_scopeId}> Mensaje <textarea required rows="5" data-v-3f877fa9${_scopeId}>${ssrInterpolate(unref(form).message)}</textarea></label>`);
            _push2(ssrRenderComponent(_component_AppButton, { block: true }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (unref(pending)) {
                    _push3(`<span data-v-3f877fa9${_scopeId2}>Enviando...</span>`);
                  } else {
                    _push3(`<span data-v-3f877fa9${_scopeId2}>Enviar mensaje `);
                    _push3(ssrRenderComponent(unref(Send), { size: 16 }, null, _parent3, _scopeId2));
                    _push3(`</span>`);
                  }
                } else {
                  return [
                    unref(pending) ? (openBlock(), createBlock("span", { key: 0 }, "Enviando...")) : (openBlock(), createBlock("span", { key: 1 }, [
                      createTextVNode("Enviar mensaje "),
                      createVNode(unref(Send), { size: 16 })
                    ]))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (unref(sent)) {
              _push2(`<p class="contact-form__ok" data-v-3f877fa9${_scopeId}>Mensaje enviado correctamente.</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(error)) {
              _push2(`<p class="contact-form__error" data-v-3f877fa9${_scopeId}>${ssrInterpolate(unref(error))}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</form>`);
          } else {
            return [
              createVNode("form", {
                class: "contact-form",
                onSubmit: withModifiers(submitForm, ["prevent"])
              }, [
                createVNode("label", null, [
                  createTextVNode(" Nombre "),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).name = $event,
                    required: "",
                    type: "text",
                    autocomplete: "name"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).name]
                  ])
                ]),
                createVNode("label", null, [
                  createTextVNode(" Correo "),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).email = $event,
                    required: "",
                    type: "email",
                    autocomplete: "email"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).email]
                  ])
                ]),
                createVNode("label", null, [
                  createTextVNode(" Asunto "),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).subject = $event,
                    required: "",
                    type: "text"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).subject]
                  ])
                ]),
                createVNode("label", null, [
                  createTextVNode(" Mensaje "),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).message = $event,
                    required: "",
                    rows: "5"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).message]
                  ])
                ]),
                createVNode(_component_AppButton, { block: true }, {
                  default: withCtx(() => [
                    unref(pending) ? (openBlock(), createBlock("span", { key: 0 }, "Enviando...")) : (openBlock(), createBlock("span", { key: 1 }, [
                      createTextVNode("Enviar mensaje "),
                      createVNode(unref(Send), { size: 16 })
                    ]))
                  ]),
                  _: 1
                }),
                unref(sent) ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "contact-form__ok"
                }, "Mensaje enviado correctamente.")) : createCommentVNode("", true),
                unref(error) ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "contact-form__error"
                }, toDisplayString(unref(error)), 1)) : createCommentVNode("", true)
              ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/ContactSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ContactSection = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-3f877fa9"]]), { __name: "ContactSection" });

export { ContactSection as default };
//# sourceMappingURL=ContactSection-BB8zEy2k.mjs.map
