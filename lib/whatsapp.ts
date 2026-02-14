export function buildWhatsAppLink({
  phone,
  message,
}: {
  phone?: string;
  message: string;
}) {
  const encoded = encodeURIComponent(message);

  const sanitizedPhone = (phone ?? "").replace(/\D/g, "");
  if (!sanitizedPhone) {
    // Useful for previews/dev: opens WhatsApp with the prefilled message.
    return `https://wa.me/?text=${encoded}`;
  }

  return `https://wa.me/${sanitizedPhone}?text=${encoded}`;
}

export function getWhatsAppPhone() {
  return process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
}
