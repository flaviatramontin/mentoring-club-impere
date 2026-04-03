from django.contrib import admin

from .models import Lead


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ("name", "profession", "revenue_range", "email", "whatsapp", "created_at")
    search_fields = ("name", "email", "whatsapp")
    list_filter = ("profession", "revenue_range", "created_at")
