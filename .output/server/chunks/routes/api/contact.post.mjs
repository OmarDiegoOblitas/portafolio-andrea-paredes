import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'vue';
import 'node:url';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10)
});
const contact_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Datos de contacto invalidos",
      data: parsed.error.flatten()
    });
  }
  return {
    ok: true,
    message: "Mensaje recibido"
  };
});

export { contact_post as default };
//# sourceMappingURL=contact.post.mjs.map
