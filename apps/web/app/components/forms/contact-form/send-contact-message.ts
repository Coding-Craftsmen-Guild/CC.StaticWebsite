import type { ContactFormValues } from "./contact-form-schema";

/**
 * Delivers a contact message. There is no backend yet, so this resolves
 * without sending. Replace the body with the real call (API route or server
 * action); throw on failure and the form shows its submit error.
 */
const sendContactMessage = async (values: ContactFormValues): Promise<void> => {
  void values;
};

export { sendContactMessage };
