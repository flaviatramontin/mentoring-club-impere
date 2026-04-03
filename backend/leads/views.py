import json
from urllib.parse import quote

from django.conf import settings
from django.http import HttpRequest, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_POST

from .models import Lead
from .services import build_lead_message, notify_new_lead


REQUIRED_FIELDS = ["name", "whatsapp", "email", "profession", "revenue_range", "goal"]


@require_GET
def healthcheck(_: HttpRequest) -> JsonResponse:
    return JsonResponse({"status": "ok"})


@csrf_exempt
@require_POST
def create_lead(request: HttpRequest) -> JsonResponse:
    try:
        payload = json.loads(request.body.decode("utf-8"))
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido."}, status=400)

    missing_fields = [field for field in REQUIRED_FIELDS if not payload.get(field)]
    if missing_fields:
        return JsonResponse(
            {"error": "Campos obrigatórios ausentes.", "fields": missing_fields},
            status=400,
        )

    lead = Lead.objects.create(
        name=payload["name"].strip(),
        whatsapp=payload["whatsapp"].strip(),
        email=payload["email"].strip().lower(),
        profession=payload["profession"],
        revenue_range=payload["revenue_range"],
        goal=payload["goal"].strip(),
    )

    notify_new_lead(lead)

    whatsapp_url = f"https://wa.me/{settings.WHATSAPP_TARGET}?text={quote(build_lead_message(lead))}"
    return JsonResponse(
        {
            "message": "Lead salvo com sucesso.",
            "whatsapp_url": whatsapp_url,
            "lead_id": lead.id,
        },
        status=201,
    )
