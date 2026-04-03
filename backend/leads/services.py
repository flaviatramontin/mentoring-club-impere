from django.conf import settings
from django.core.mail import send_mail

from .models import Lead


def build_lead_message(lead: Lead) -> str:
    return (
        "Novo lead recebido pela landing page Mentoring Club Impere.\n\n"
        f"Nome: {lead.name}\n"
        f"WhatsApp: {lead.whatsapp}\n"
        f"E-mail: {lead.email}\n"
        f"Profissão: {lead.get_profession_display()}\n"
        f"Faturamento mensal: {lead.get_revenue_range_display()}\n"
        f"Objetivo com a Mentoria: {lead.goal}\n"
    )


def notify_new_lead(lead: Lead) -> None:
    if not settings.EMAIL_HOST:
        return

    try:
        send_mail(
            subject="Novo lead recebido",
            message=build_lead_message(lead),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.LEAD_NOTIFICATION_EMAIL],
            fail_silently=False,
        )
    except Exception:
        # O lead ja foi salvo; nao interrompemos a captacao caso o SMTP falhe.
        return
