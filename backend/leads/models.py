from django.db import models


class Lead(models.Model):
    PROFESSION_CHOICES = [
        ("profissional liberal", "Profissional liberal"),
        ("mentora", "Mentora"),
        ("prestadora de servico", "Prestadora de serviço"),
    ]

    REVENUE_CHOICES = [
        ("acima de 5k/mes", "Acima de 5k/mês"),
        ("de 5k a 10k/mes", "De 5k a 10k/mês"),
        ("de 10k a 30k/mes", "De 10k a 30k/mês"),
        ("acima de 30k/mes", "Acima de 30k/mês"),
    ]

    name = models.CharField("Nome", max_length=150)
    whatsapp = models.CharField("WhatsApp", max_length=20)
    email = models.EmailField("E-mail")
    profession = models.CharField("Profissão", max_length=40, choices=PROFESSION_CHOICES)
    revenue_range = models.CharField("Faturamento mensal", max_length=40, choices=REVENUE_CHOICES)
    goal = models.TextField("Objetivo com a mentoria")
    created_at = models.DateTimeField("Criado em", auto_now_add=True)

    class Meta:
        verbose_name = "Lead"
        verbose_name_plural = "Leads"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} - {self.email}"
